let message = ["hi", "this", "is", "my", "javascript"];

let result = [];

for (let i = 0; i < message.length; i++) {

    let rev = "";

    for (let j = message[i].length - 1; j >= 0; j--) {
        rev = rev + message[i].charAt(j);
    }

    result.push(rev);
}

console.log(result);