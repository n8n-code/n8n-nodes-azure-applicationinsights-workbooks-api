import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureApplicationinsightsWorkbooksApi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Applicationinsights Workbooks API',
                name: 'N8nDevAzureApplicationinsightsWorkbooksApi',
                icon: { light: 'file:./azure-applicationinsights-workbooks-api.png', dark: 'file:./azure-applicationinsights-workbooks-api.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Application Insights workbook type.',
                defaults: { name: 'Azure Applicationinsights Workbooks API' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureApplicationinsightsWorkbooksApiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
