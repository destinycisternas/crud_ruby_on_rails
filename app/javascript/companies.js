$(document).on('turbo:load', function() {
  if ($('body').attr('data-resource') === 'companies') {
    CompaniesForm.setup()
  }
})

var CompaniesForm = {
  initCompanySearch: function(searchInput) {
    const filter = searchInput.val().toLowerCase()
    const tableBody = $("#companiesTableBody")
    const rows = tableBody.find("tr")

    if (!searchInput.length || !rows.length) return;

    rows.each(function() {
      const cells = this.cells
      const nameText = cells[0].innerText.toLowerCase()
      const rutText  = cells[1].innerText.toLowerCase()
      const muestra = nameText.includes(filter) || rutText.includes(filter)

      this.style.display = muestra ? "" : "none"
    })
  },

  setup: function() {
    console.log("Hola companies ")
    $("#searchInput").on('input', function() {
      CompaniesForm.initCompanySearch($(this))
    })
  }
}
