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

  class saveEmployeesChain extends ActionChain {

    /**
     * Saves Employees record data
     * @param {Object} context
     * @param {Object} params
     * @param {string} params.employeesId 
     */
    async run(context, { employeesId }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      // Updates form status to Saving.
      $variables.employeesEditFormStatus = 'saving';

      try {
        // Validates Employees form
        const validateFormResult = await Actions.callChain(context, {
          chain: 'flow:validateFormChain',
          params: {
            validationGroupId: 'employees-validation-group-694834605-1',
          },
        }, { id: 'validateEmployees' });

        if (!validateFormResult) {
          return;
        }

        const payload = await this.preparePatchPayload(context, {
          updatedRecord: $variables.employees,
          fetchedRecord: $variables.fetchedEmployees,
        });

        if (payload === undefined) {
          // Return from the action chain when there are no changes to save
          return;
        }

        // Initiates REST call saving Employees data
        const callRestResult = await Actions.callRest(context, {
          endpoint: 'businessObjects/update_Employees',
          body: payload,
          headers: $variables.employeesETag ? { 'If-Match': $variables.employeesETag } : null,
          requestType: 'json',
          uriParams: {
            'Employees_Id': employeesId,
          },
        }, { id: 'saveEmployees' });

        if (!callRestResult.ok) {
          // Create error message
          const errorMessage = callRestResult.body?.detail || callRestResult.body?.['o:errorDetails']?.[0]?.detail || `Could not edit Employees: status ${callRestResult.status}`;
          // Fires a notification event about failed save
          await Actions.fireNotificationEvent(context, {
            summary: 'Save failed',
            message: errorMessage,
          }, { id: 'fireErrorNotification' });

          return;
        }

        // Fires a notification event about successful save
        await Actions.fireNotificationEvent(context, {
          summary: 'Employees saved',
          message: 'Employees record successfully updated',
          displayMode: 'transient',
          type: 'confirmation',
        }, { id: 'fireSuccessNotification' });

        // Calls action chain re-loading Employees data
        await Actions.callChain(context, {
          chain: 'loadEmployeesChain',
          params: {
            employeesId: $constants.empNameFetch,
          },
        }, { id: 'callLoadEmployeesChain' });
      } finally {
        // Updates form status to Ready.
        $variables.employeesEditFormStatus = 'ready';
      }
    }

    /**
     * Prepares PATCH endpoint payload, calculates changed fields.
     * @param {any} updatedRecord
     * @param {any} fetchedRecord
     * @return {any} calculated payload
     */
    async preparePatchPayload(context, { updatedRecord, fetchedRecord }) {
      let payload = updatedRecord;
      let hasChanges = true;
      if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
        // filter the object to only those top-level fields that differ from the original fetched record
        payload = Object.fromEntries(Object.entries(payload).filter(([field, value]) =>
          JSON.stringify(value) !== JSON.stringify(fetchedRecord?.[field])
        ));
        hasChanges = Object.keys(payload).length > 0;
      }

      if (!hasChanges) {
        payload = undefined;
      }

      return payload;
    }

  }

  return saveEmployeesChain;
});
