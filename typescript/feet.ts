function feet(value: number) {
    return 5 + value;
}

let myLength: number = 123;

document.body.innerHTML = feet(myLength).toString();
