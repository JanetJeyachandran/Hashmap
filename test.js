const HashMap = require('./hashmap');

const test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

test.set('apple', 'crimson');
test.set('lion', 'amber');

console.log('Length before moon:', test.length());
console.log('Capacity before moon:', test.capacity);

test.set('moon', 'silver');

console.log('Length after moon:', test.length());
console.log('Capacity after growth:', test.capacity);

console.log('Has grape?', test.has('grape'));
console.log('Get apple:', test.get('apple'));
console.log('Remove dog:', test.remove('dog'));
console.log('Length after remove:', test.length());
console.log('Keys:', test.keys());
console.log('Values:', test.values());
console.log('Entries:', test.entries());

test.clear();
console.log('Length after clear:', test.length());
