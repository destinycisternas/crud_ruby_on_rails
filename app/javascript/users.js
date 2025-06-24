$(document).on('turbo:load', function() {
  if ($('body').attr('data-resource') == 'users') {
    UsersForm.setup()
  }
})

var UsersForm = {
  setup: function(){
    console.log("hola users")
  }
} 