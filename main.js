function mainclass() {
  function contacts() {
    setScreen("contacts");
  }
  function help() {
    setScreen("help_screen");
  }
  function groupchat() {
    setScreen("groupchat");
  }
  function chat(personclickedon) {
    setScreen("chat");
    // added chatting from other person
    var number = randomNumber(0, 4);
    var table = ["Yes!", "Hello!", "NOOOOO!", "?", "Uh????"];
    var text = table[number];
    setText("chat_other_textarea", personclickedon + ": " + text);
    setText("call_other_name_label", "Name: " + personclickedon);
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
  function mute() {
    // added mute options
    if (getText("call_mute_button") == "Unmute") {
      setText("call_mute_button", "Mute");
    } else if (getText("call_mute_button") == "Mute") { 
      setText("call_mute_button", "Unmute");
      }
  }
  function deafen() {
    // added deafen
    if (getText("call_deafen_button") == "Undeafen") {
      setText("call_deafen_button", "Deafen");
    } else if (getText("call_deafen_button") == "Deafen") { 
      setText("call_deafen_button", "Undeafen");
      }
  }
  function groupmute() {
    // added mute options
    if (getText("groupchat_unmute_button") == "Unmute") {
      setText("groupchat_unmute_button", "Mute");
    } else if (getText("groupchat_unmute_button") == "Mute") { 
      setText("groupchat_unmute_button", "Unmute");
      }
  }
  function groupdeafen() {
    // added deafen
    if (getText("groupchat_undeaf_button") == "Undeafen") {
      setText("groupchat_undeaf_button", "Deafen");
    } else if (getText("groupchat_undeaf_button") == "Deafen") { 
      setText("groupchat_undeaf_button", "Undeafen");
      }
  }
  onEvent("chat_send_button", "click", function( ) {
    setText("chat_you_textarea", "You: " + getText("chat_text_textinput"));
    
  });
  onEvent("contacts_person1", "click", function() {
    var personclickedon = "Person 1";
    chat(personclickedon);
  });
  onEvent("contacts_person2", "click", function() {
    var personclickedon = "Person 2";
    chat(personclickedon);
  });
  onEvent("contacts_person3", "click", function() {
    var personclickedon = "Person 3";
    chat(personclickedon);
  });
  onEvent("contacts_person4", "click", function() {
    var personclickedon = "Person 4";
    chat(personclickedon);
  });
  onEvent("contacts_person5", "click", function() {
    var personclickedon = "Person 5";
    chat(personclickedon);
  });
  onEvent("call_groupchat_button", "click", groupchat);
  onEvent("groupchat_home_button", "click", home);
  onEvent("groupchat_undeaf_button", "click", groupdeafen);
  onEvent("groupchat_unmute_button", "click", groupmute);
  onEvent("home_contacts_button", "click", contacts);
  onEvent("home_help_button", "click", help);
  onEvent("home_settings_button", "click", setting);
  onEvent("contacts_home_button", "click", home);
  onEvent("help_BackButton", "click", home);
  onEvent("settings_home_button", "click", home);
  onEvent("chat_home_button", "click", home);
  onEvent("chat_call_button", "click", call);
  onEvent("call_home_button", "click", home);
  onEvent("call_mute_button", "click", mute);
  onEvent("call_deafen_button", "click", deafen);
}
mainclass();
