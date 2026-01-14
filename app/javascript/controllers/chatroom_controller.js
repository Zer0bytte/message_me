import { Controller } from "@hotwired/stimulus"

window.scroll_bottom = function () {
    if ($('#messages').length > 0) {
        $('#messages').scrollTop($('#messages')[0].scrollHeight);
    }
}
window.submit_message = function () {
    $('#message_body').on('keydown', function (e) {
        if (e.keyCode == 13) {
            $('button').click();
            e.target.value = "";
        }
    })
}
scroll_bottom();
submit_message();
export default class extends Controller {
    connect() { }
}

