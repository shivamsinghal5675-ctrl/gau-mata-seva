import List "mo:core/List";
import Time "mo:core/Time";

actor {
  public type Donation = {
    id : Nat;
    name : ?Text;
    amount : Nat;
    message : ?Text;
    timestamp : Text;
  };

  let donations = List.empty<Donation>();
  var nextId : Nat = 0;

  public func submitDonation(name : ?Text, amount : Nat, message : ?Text) : async Nat {
    let id = nextId;
    nextId += 1;
    let now : Int = Time.now();
    let ts = now.toText();
    donations.add({ id; name; amount; message; timestamp = ts });
    id;
  };

  public query func getDonations() : async [Donation] {
    let all = donations.toArray();
    let reversed = all.reverse();
    if (reversed.size() <= 50) {
      reversed;
    } else {
      reversed.sliceToArray(0, 50);
    };
  };
};
