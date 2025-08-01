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

  class loadEmployeesChain extends ActionChain {

    /**
     * Loads Employees record data
     * @param {Object} context
     * @param {Object} params
     * @param {string} params.employeesId 
     */
    async run(context, { employeesId }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      // Updates form status to Loading.
      $variables.employeesEditFormStatus = 'loading';

      try {
        // Tests the REST call can be initiated
        if (true && employeesId !== undefined) {
          // Initiates REST call loading Employees data
          const callRestResult = await Actions.callRest(context, {
            endpoint: 'businessObjects/get_Employees',
            responseType: 'getEmployeesResponse',
            uriParams: {
              'Employees_Id': employeesId,
            },
          }, { id: 'loadEmployees' });

          if (!callRestResult.ok) {
            // Shows an error message informing about data load failure
            await Actions.fireNotificationEvent(context, {
              summary: 'Could not load data',
              message: 'Could not load data: status ' + callRestResult.status,
              displayMode: 'persist',
              type: 'error',
            }, { id: 'fireErrorNotification' });

            return;
          }

          // Assigns data loaded by the REST call to the Employees variable
          $variables.fetchedEmployees = callRestResult.body;

          // Assigns data loaded by the REST call to the Employees variable
          $variables.employeesETag = callRestResult.headers.get('ETag');

          // Assigns data loaded by the REST call to the Employees editable record variable
          $variables.employees = $variables.fetchedEmployees;
        }
      } finally {
        // Updates form status to Ready.
        $variables.employeesEditFormStatus = 'ready';
      }
    }
  }

  return loadEmployeesChain;
});
