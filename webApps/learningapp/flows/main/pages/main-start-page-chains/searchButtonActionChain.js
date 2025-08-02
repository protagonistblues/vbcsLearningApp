define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils',
], (
  ActionChain,
  Actions,
  ActionUtils
) => {
  'use strict';

  class searchButtonActionChain extends ActionChain {

    /**
     * @param {Object} context
     */
    async run(context) {
      const { $page, $flow, $application, $constants, $variables } = context;

      let valid = await Actions.callChain(context, {
        chain: 'flow:validateFormChain',
        params: {
          validationGroupId: 'search-form',
        },
      });

      if (valid) {
        const fetchDialogOpen = await Actions.callComponentMethod(context, {
          selector: '#fetchDialog',
          method: 'open',
        });

        await Actions.resetVariables(context, {
        });

        let fetchEmployees  = [];

        const response = await Actions.callRest(context, {
          endpoint: 'businessObjects/getall_Employees',
          uriParams: {
            fields: 'id,lastName,firstName,email,phoneNumber,salary,department',
            q: "id=" + $variables.searchEmpId,
            onlyData: true,
          },
        });
        if (response.body && response.body.count > 0) {
          let actionChainFetchedEmployeeId = response.body.items[0].id;
          const response2 = await Actions.callRest(context, {
            endpoint: 'businessObjects/getall_Employees',
            uriParams: {
              fields: 'id,lastName,firstName,email,phoneNumber,salary,department',
              q: "id=" + $variables.searchEmpId,
              onlyData: true,
          },

        }
        
      }
    }
  }

  return searchButtonActionChain;
});
