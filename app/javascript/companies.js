$(document).on('turbolinks:load', function() {
  if ($('body').attr('data-resource') == 'companies') {
    CompaniesForm.setup()
  }
})

var CompaniesForm = {
  setup: function(){
    console.log("hola")
  }
} 