class ChatroomChannel < ApplicationCable::Channel
  def subscribed
    stream_from "chatroom_channel"
    ActionCable.server.broadcast("chatroom_channel", {
      username: current_user.username,
      type: "confirmation",
      message: "#{current_user.username} entered the room"
    })
  end

  def unsubscribed
  end
end
