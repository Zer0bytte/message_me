// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"
import "channels"

$(document).on('turbo:load', function () {
    $('.ui.dropdown').dropdown();
});

$(document).on('click', '.message .close', function () {
    $(this).closest('.message').transition('fade');
});