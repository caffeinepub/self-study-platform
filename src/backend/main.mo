import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  let userNotesMap = Map.empty<Principal, Map.Map<Text, Text>>();

  public shared ({ caller }) func saveNote(lessonId : Text, note : Text) : async () {
    if (note.size() > 2000) {
      Runtime.trap("Note is too long. Max 2000 characters.");
    };

    if (lessonId.size() > 100) {
      Runtime.trap("Lesson id is too long. Max 100 characters.");
    };

    let notes = switch (userNotesMap.get(caller)) {
      case (?existing) { existing };
      case (null) { Map.empty<Text, Text>() };
    };

    notes.add(lessonId, note);
    userNotesMap.add(caller, notes);
  };

  public query ({ caller }) func getNote(lessonId : Text) : async ?Text {
    switch (userNotesMap.get(caller)) {
      case (?notes) { notes.get(lessonId) };
      case (null) { null };
    };
  };

  public query ({ caller }) func getAllNotes() : async [(Text, Text)] {
    switch (userNotesMap.get(caller)) {
      case (?notes) { notes.toArray() };
      case (null) { [] };
    };
  };
};
