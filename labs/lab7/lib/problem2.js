class BankAccount{
    constructor(owner, balance=0){
        this.owner = owner;
        this.balance = balance;
    }
    
    deposit(amount){
        this.balance += amount;
        return this.balance;
    }
    
    withdraw(amount){
        /*
            if (amount > this.balance){
                return null;
            }
            this.balance -= amount;
            return this.balance;
        */

        return amount > this.balance ? null : (this.balance -= amount);
    }

    summary(){
        return `${this.owner}: ${this.balance} THB savings`;
    }
    
    static bankName(){
        return "KKU Bank";
    }
}

class SavingsAccount extends BankAccount {
    constructor(owner, balance=0, rate=0.02) {
        super(owner, balance);
        this.rate = rate;
    }
    
    addInterest(interestValue = this.interst){
        if (interestValue != null){
            this.rate = interestValue;
            //console.log("update interst value " + this.rate);
        }

        let addValue = this.balance * this.rate;
        this.balance += addValue
        return this.balance;
    }

    summary() {
        return `${super.summary()} @ ${this.rate}`
    }
}

let savingAct;
savingAct = new SavingsAccount("Ann", 1000);
console.log(savingAct.deposit(500));
console.log(savingAct.withdraw(2000));
console.log(savingAct.addInterest(0.03));
console.log(savingAct.summary());
console.log(`${BankAccount.bankName()} ${SavingsAccount.bankName()}`);