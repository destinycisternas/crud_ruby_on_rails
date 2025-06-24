$(document).on('turbo:load', function() {
  if ($('body').attr('data-resource') == 'claims') {
    ClaimsForm.setup()
  }
})

var ClaimsForm = {
  setup: function(){
    console.log("hola claims")
  }
} 