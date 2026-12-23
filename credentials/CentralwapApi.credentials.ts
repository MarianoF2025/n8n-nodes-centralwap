import type { IAuthenticateGeneric, Icon, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow';
import { D } from '../nodes/Centralwap/definicion';

export class CentralwapApi implements ICredentialType {
	name = 'centralwapApi';

	displayName = 'Centralwap API';

	icon: Icon = { light: 'file:../icons/centralwap.svg', dark: 'file:../icons/centralwap.dark.svg' };

	documentationUrl = 'https://app.centralwap.com';

	properties: INodeProperties[] = [
		{
			displayName: D.marca.llave,
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: D.marca.llave_ayuda,
		},
		{ displayName: 'API', name: 'api', type: 'hidden', default: D.api },
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: { headers: { Authorization: '=Bearer {{$credentials.apiKey}}', 'Accept-Language': D.idioma } },
	};

	test: ICredentialTestRequest = { request: { baseURL: '={{$credentials.api}}', url: '/yo' } };
}
