import consumer from "channels/consumer"

consumer.subscriptions.create("ChatroomChannel", {
  connected() {
  },

  disconnected() {
    // Called when the subscription has been terminated by the server
  },

  received(data) {
    if (data.type === 'confirmation') {
      $('.content .menu').append(`
         <a class="item">
            ${data.username}
          </a>
          `)

    }
    $('.ui .feed').append(data.mod_message)
    scroll_bottom()
  }
});
