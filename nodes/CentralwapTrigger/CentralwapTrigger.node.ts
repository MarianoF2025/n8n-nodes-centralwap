import { createHmac, timingSafeEqual } from 'crypto';
import type { IDataObject, IHookFunctions, INodeType, INodeTypeDescription, IWebhookFunctions, IWebhookResponseData } from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';
import { D } from '../Centralwap/definicion';
import { pedir } from '../Centralwap/pedir';

const EVENTOS = D.grupos.flatMap((g) => g.eventos);

/** The event comes from Centralwap if it was signed less than five minutes ago with the secret received when the webhook was registered. */
export function firmaValida(clave: string, firma: string, cuerpo: Buffer | string, ahora = Date.now()): boolean {
	const m = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(firma);
	if (!m || Math.abs(ahora / 1000 - Number(m[1])) > 300) return false;
	const esperada = createHmac('sha256', clave).update(`${m[1]}.`).update(cuerpo).digest();
	return timingSafeEqual(Buffer.from(m[2], 'hex'), esperada);
}

export class CentralwapTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Centralwap Trigger',
		name: 'centralwapTrigger',
		icon: { light: 'file:../../icons/centralwap.svg', dark: 'file:../../icons/centralwap.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle: `={{ $parameter["eventos"].map((e) => (${JSON.stringify(Object.fromEntries(EVENTOS.map((e) => [e.evento, e.nombre])))})[e]).join(", ") }}`,
		description: D.textos.aviso,
		defaults: { name: 'Centralwap Trigger' },
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'centralwapApi', required: true }],
		webhooks: [{ name: 'default', httpMethod: 'POST', responseMode: 'onReceived', path: 'webhook' }],
		properties: [
			{
				displayName: D.textos.eventos,
				name: 'eventos',
				type: 'multiOptions',
				required: true,
				default: [],
				options: EVENTOS.map((e) => ({ name: e.nombre, value: e.evento, description: `${D.textos.cuando}${e.cuando}` })),
			},
		],
	};

	webhookMethods = {
		default: {
			async checkExists(this: IHookFunctions): Promise<boolean> {
				const guardado = this.getWorkflowStaticData('node');
				if (!guardado.id || !guardado.clave) return false;
				const [aviso] = (await pedir(this, 'GET', `/avisos/${guardado.id as string}`)) as Array<{ url: string; eventos: string[]; estado: string }>;
				const eventos = this.getNodeParameter('eventos') as string[];
				const igual = !!aviso && aviso.estado === 'activo' && aviso.url === this.getNodeWebhookUrl('default') && [...aviso.eventos].sort().join() === [...eventos].sort().join();
				// If anything changed, delete the previous webhook so that n8n registers a new one.
				if (aviso && !igual) await pedir(this, 'DELETE', `/avisos/${guardado.id as string}`);
				return igual;
			},
			async create(this: IHookFunctions): Promise<boolean> {
				const aviso = (await pedir(this, 'POST', '/avisos', {
					url: this.getNodeWebhookUrl('default'),
					eventos: this.getNodeParameter('eventos') as string[],
					nombre: `n8n · ${this.getWorkflow().name ?? ''}`.slice(0, 80),
				})) as { id: string; clave: string };
				Object.assign(this.getWorkflowStaticData('node'), { id: aviso.id, clave: aviso.clave });
				return true;
			},
			async delete(this: IHookFunctions): Promise<boolean> {
				const guardado = this.getWorkflowStaticData('node');
				if (guardado.id) await pedir(this, 'DELETE', `/avisos/${guardado.id as string}`);
				delete guardado.id;
				delete guardado.clave;
				return true;
			},
		},
	};

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const { clave } = this.getWorkflowStaticData('node') as { clave?: string };
		const pedido = this.getRequestObject() as unknown as { rawBody: Buffer };
		const firma = String(this.getHeaderData()['centralwap-firma'] ?? '');
		if (!clave || !firmaValida(clave, firma, pedido.rawBody)) {
			this.getResponseObject().status(401).send('Invalid signature').end();
			return { noWebhookResponse: true };
		}
		return { workflowData: [this.helpers.returnJsonArray(this.getBodyData() as IDataObject)] };
	}
}
