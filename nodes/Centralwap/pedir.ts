import type { IDataObject, IExecuteFunctions, IHookFunctions, IHttpRequestMethods, ILoadOptionsFunctions, JsonObject } from 'n8n-workflow';
import { NodeApiError } from 'n8n-workflow';

/** Sends a request to the Centralwap API. On failure, the error shows the message returned by the API. */
export async function pedir(
	ctx: IExecuteFunctions | IHookFunctions | ILoadOptionsFunctions,
	metodo: IHttpRequestMethods,
	ruta: string,
	datos: IDataObject = {},
	itemIndex?: number,
): Promise<unknown> {
	const { api } = await ctx.getCredentials('centralwapApi', itemIndex);
	const r = (await ctx.helpers.httpRequestWithAuthentication.call(ctx, 'centralwapApi', {
		method: metodo,
		url: `${api as string}${ruta}`,
		json: true,
		returnFullResponse: true,
		ignoreHttpStatusErrors: true,
		...(metodo === 'GET' ? { qs: datos } : metodo === 'DELETE' ? {} : { body: datos }),
	})) as { statusCode: number; body: IDataObject };
	if (r.statusCode >= 400) {
		const message = (r.body?.mensaje as string) ?? `Centralwap: ${r.statusCode}`;
		throw new NodeApiError(ctx.getNode(), (r.body ?? {}) as JsonObject, { message, httpCode: String(r.statusCode), itemIndex });
	}
	return r.body.datos;
}
