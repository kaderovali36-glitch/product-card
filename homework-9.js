const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const result = numbers.filter((number) => number > 5);

console.log(result);

const cars = ['BMW', 'Volvo', 'Lada', 'Ford'];
console.log(cars.includes('Mercedes'))

function reverseArray(numbers, cars) {
    numbers.reverse();
    cars.reverse();
    console.log(numbers, cars);
}
reverseArray(numbers, cars);

import { comments } from './comments.js';

const emailsWithCom = comments.filter((comment) => { return comment.email.endsWith('.com'); });
console.log(emailsWithCom)


function changePostId(comments) {
    comments.forEach((comment) => {
        if (comment.id <= 5) {
            comment.postId = 2;
        } else {
            comment.postId = 1;
        }
    });
}

changePostId(comments);
console.log(comments);

const commentsReduced = comments.map((comment) => ({ id: comment.id, name: comment.name }));
console.log(commentsReduced);

function checkInvalid(comments) {
    comments.forEach((comment) => {
        if (comment.body.length > 180) {
            comment.invalid = true;
        } else {
            comment.invalid = false;
        }
    });
}
checkInvalid(comments);
console.log(comments);

const mails =
    comments.reduce((mails, comment) => {
        mails.push(comment.email);
        return mails;
    }, []);
console.log(mails);

const eMails = comments.map((comment) => {
    return comment.email;
});
console.log(eMails);

console.log(eMails.toString());
console.log(mails.join('/'));