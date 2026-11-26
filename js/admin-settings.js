/**
 * AddressZen Admin Settings JavaScript
 * 
 * Handles dynamic behavior in the admin settings page
 */

jQuery(document).ready(function($) {
  var prefix = 'woocommerce_addresszen_addresszen_';

  function getField(name) {
    return $('[name="' + prefix + name + '"]');
  }

  function getRow(name) {
    return getField(name).closest('tr');
  }

  // Toggle visibility of separate finder dependent fields
  function toggleSeparateFinderDeps() {
    var checked = getField('separate_finder').is(':checked');
    getRow('separate_finder_position').toggle(checked);
    getRow('address_finder_label').toggle(checked);
    getRow('hide_address_fields').toggle(checked);
    getRow('allow_manual_entry').toggle(checked);
  }

  // Toggle visibility of line one limit field
  function toggleLineOneDeps() {
    var checked = getField('limit_line_one').is(':checked');
    getRow('max_line_one').toggle(checked);
  }

  // Run on page load
  toggleSeparateFinderDeps();
  toggleLineOneDeps();

  // Run when checkboxes change
  getField('separate_finder').on('change', toggleSeparateFinderDeps);
  getField('limit_line_one').on('change', toggleLineOneDeps);
});
