export default function UpdateEntity(clientAPI) {
    if (clientAPI.getODataProvider('/ManageRisk/Services/RiskManagementService.service').isDraftEnabled('Risks')) {
        return clientAPI.executeAction({
            'Name': '/ManageRisk/Actions/RiskManagementService/Risks/Risks_UpdateEntity.action',
            'Properties': {
                'OnSuccess': ''
            }
        }).then((result) => {
            return clientAPI.executeAction({
                'Name': '/ManageRisk/Actions/DraftSaveEntity.action',
                'Properties': {
                    'Target': {
                        'EntitySet': 'Risks'
                    }
                }
            });
        });
    } else {
        return clientAPI.executeAction('/ManageRisk/Actions/RiskManagementService/Risks/Risks_UpdateEntity.action');
    }
}