import type { IDataObject, IExecuteFunctions, IHttpRequestMethods, ILoadOptionsFunctions, INodeExecutionData, INodeProperties, INodePropertyOptions, INodeType, INodeTypeDescription, JsonObject } from 'n8n-workflow';
import { NodeApiError, NodeConnectionTypes } from 'n8n-workflow';
import { D } from './definicion';
import { pedir } from './pedir';

interface Campo { clave: string; tipo: string; nombre: string; ayuda: string; obligatorio?: boolean; defecto?: string; opciones?: string[][] }
interface Accion { clave: string; metodo: string; ruta: string; lista?: boolean; nombre: string; que: string; fijo?: IDataObject; campos: Campo[] }
const ACCIONES = D.acciones as unknown as Accion[];

const campo = (c: Campo): INodeProperties => ({
	displayName: c.nombre,
	name: c.clave,
	description: c.ayuda,
	default: c.defecto ?? '',
	...(c.obligatorio ? { required: true } : {}),
	...(c.tipo === 'opciones'
		? { type: 'options', options: (c.opciones ?? []).map(([value, name]) => ({ name, value })) }
		: c.tipo === 'area' || c.tipo === 'persona'
			? { type: 'options', typeOptions: { loadOptionsMethod: c.tipo === 'area' ? 'areas' : 'personas' } }
			: c.tipo === 'fecha'
				? { type: 'dateTime' }
				: { type: 'string', ...(c.tipo === 'largo' ? { typeOptions: { rows: 4 } } : {}) }),
});

// For each action: required fields first; the rest are optional and added on demand.
const deLaAccion = (a: Accion): INodeProperties[] => {
	const displayOptions = { show: { operation: [a.clave] } };
	const demas = a.campos.filter((c) => !c.obligatorio);
	return [
		...a.campos.filter((c) => c.obligatorio).map((c) => ({ ...campo(c), displayOptions })),
		...(a.lista ? [{ displayName: D.textos.cuantos, name: 'limite', type: 'number' as const, typeOptions: { minValue: 1, maxValue: 100 }, default: 50, description: D.textos.cuantos_ayuda, displayOptions }] : []),
		...(demas.length ? [{ displayName: D.textos.mas, name: 'mas', type: 'collection' as const, placeholder: D.textos.mas_boton, default: {}, options: demas.map(campo), displayOptions }] : []),
	];
};

async function delEquipo(ctx: ILoadOptionsFunctions, cual: 'areas' | 'personas'): Promise<INodePropertyOptions[]> {
	const equipo = (await pedir(ctx, 'GET', '/equipo')) as Record<string, Array<{ id: string; nombre: string }>>;
	return [{ name: D.textos.sin_elegir, value: '' }, ...equipo[cual].map((x) => ({ name: x.nombre, value: x.id }))];
}

export class Centralwap implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Centralwap',
		name: 'centralwap',
		icon: { light: 'file:../../icons/centralwap.svg', dark: 'file:../../icons/centralwap.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: `={{ (${JSON.stringify(Object.fromEntries(ACCIONES.map((a) => [a.clave, a.nombre])))})[$parameter["operation"]] }}`,
		description: D.textos.acciones,
		defaults: { name: 'Centralwap' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'centralwapApi', required: true }],
		properties: [
			{
				displayName: D.textos.que_hacer,
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: ACCIONES.map((a) => ({ name: a.nombre, value: a.clave, description: a.que, action: a.nombre.charAt(0) + a.nombre.slice(1).toLowerCase() })),
				default: 'mandar_mensaje',
			},
			...ACCIONES.flatMap(deLaAccion),
		],
	};

	methods = {
		loadOptions: {
			async areas(this: ILoadOptionsFunctions) {
				return await delEquipo(this, 'areas');
			},
			async personas(this: ILoadOptionsFunctions) {
				return await delEquipo(this, 'personas');
			},
		},
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const salida: INodeExecutionData[] = [];
		for (let i = 0; i < items.length; i++) {
			try {
				const a = ACCIONES.find((x) => x.clave === this.getNodeParameter('operation', i))!;
				const mas = this.getNodeParameter('mas', i, {}) as IDataObject;
				const datos: IDataObject = { ...a.fijo };
				let ruta = a.ruta;
				for (const c of a.campos) {
					const v = c.obligatorio ? this.getNodeParameter(c.clave, i) : mas[c.clave];
					if (v === undefined || v === null || v === '') continue;
					if (ruta.includes(`{${c.clave}}`)) ruta = ruta.replace(`{${c.clave}}`, encodeURIComponent(String(v)));
					else datos[c.clave] = c.tipo === 'fecha' ? String(v).slice(0, 10) : (v as string);
				}
				if (a.lista) datos.limite = this.getNodeParameter('limite', i) as number;
				// If n8n retries the same execution, the message is not sent twice.
				if (a.clave === 'mandar_mensaje') datos.id_cliente = `n8n:${this.getExecutionId()}:${this.getNode().id}:${i}`;
				const r = await pedir(this, a.metodo as IHttpRequestMethods, ruta, datos, i);
				for (const json of (Array.isArray(r) ? r : [r]) as IDataObject[]) salida.push({ json, pairedItem: { item: i } });
			} catch (error) {
				if (!this.continueOnFail()) throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex: i });
				salida.push({ json: { error: (error as Error).message }, pairedItem: { item: i } });
			}
		}
		return [salida];
	}
}
