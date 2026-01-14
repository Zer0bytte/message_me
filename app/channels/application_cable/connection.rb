module ApplicationCable
  class Connection < ActionCable::Connection::Base
    identified_by :current_user

    def connect
      self.current_user = find_verified_user
    end

    private

    def find_verified_user
      # 1. Get the name of your Rails session cookie (it's usually '_your_app_name_session')
      #    You can verify the exact name in your browser's dev tools under Application -> Cookies
      session_cookie_name = Rails.application.config.session_options[:key]

      # 2. Access the cookie value via cookies.encrypted
      #    We use 'encrypted' because Rails encrypts the session cookie by default.
      if session_cookie_content = cookies.encrypted[session_cookie_name]
        user_id = session_cookie_content["user_id"]

        if verified_user = User.find_by(id: user_id)
          verified_user
        else
          # User ID was in the session, but user not found in DB
          reject_unauthorized_connection
        end
      else
        # No session cookie found
        reject_unauthorized_connection
      end
    end
  end
end
