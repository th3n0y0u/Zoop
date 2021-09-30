function mainclass() {
  function contacts() {
    setScreen("contacts");
  }
  function help() {
    setScreen("help_screen");
  }
  function chat() {
    setScreen("chat");
  }
  function call() {
    setScreen("call");
  }
  function home() {
    setScreen("home");
  }
  function setting() {
    setScreen("settings_screen");
  }
  onEvent("chat_send_button", "click", function( ) {
    setText("chat_you_textarea", "You:" + getText("chat_text_textinput"));
  });
  onEvent("home_contacts_button", "click", contacts);
  onEvent("home_help_button", "click", help);
  onEvent("home_settings_button", "click", setting);
  onEvent("contacts_person1", "click", chat);
  onEvent("contacts_person2", "click", chat);
  onEvent("contacts_person3", "click", chat);
  onEvent("contacts_person4", "click", chat);
  onEvent("contacts_person5", "click", chat);
  onEvent("contacts_home_button", "click", home);
  onEvent("help_BackButton", "click", home);
  onEvent("settings_home_button", "click", home);
  onEvent("chat_home_button", "click", home);
  onEvent("chat_call_button", "click", call);
  onEvent("call_home_button", "click", home);
}
mainclass();
