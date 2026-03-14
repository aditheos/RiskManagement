export default function NavToEdit(clientAPI) {
    if (clientAPI.getODataProvider('/ManageRisk/Services/RiskManagementService.service').isDraftEnabled('Mitigations')) {
        return clientAPI.executeAction({
            'Name': '/ManageRisk/Actions/DraftEditEntity.action',
            'Properties': {
                'Target': {
                    'EntitySet': 'Mitigations'
                },
                'OnSuccess': '/ManageRisk/Actions/RiskManagementService/Mitigations/NavToMitigations_Edit.action'
            }
        });
    } else {
        return clientAPI.executeAction('/ManageRisk/Actions/RiskManagementService/Mitigations/NavToMitigations_Edit.action');
    }
}