define(['vb/BusinessObjectsTransforms'],
  function (BOTransforms) {
  'use strict';

  class PageModule {
    getName(context){
      return context.data.id + ' - ' + context.data.lastName + ', ' + context.data.firstName ;
    }
    processFilter(configuration, options, transformsContext) {
      let textValue = options && options.text;
      if (transformsContext && transformsContext['vb-textFilterAttributes']) {
        let options_new = {
          op: '$or',
          criteria: [
          ]
        };
        for (let i = 0; i < transformsContext['vb-textFilterAttributes'].length; i++) {
          let itemCriterion = {};
          itemCriterion.attribute = transformsContext['vb-textFilterAttributes'][i];
          itemCriterion.op = '$co';
          itemCriterion.value = textValue;
          options_new.criteria.push(itemCriterion);
        }
        options = options_new;
      }
      return BOTransforms.request.filter(configuration, options);
    }
  }
  
  return PageModule;
});
