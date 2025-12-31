// let komie = [
//     'Mr Joel',
//     'Gift',
//     'Prosper',
//     'Okeks',
//     'VsCode',
//     'Daniel',
//     'Rapheal',
//     'Ernest',
//     'Favour',
// ];



// document.write("<p>" + komie[0] + "</p>")
// document.write("<p>" + komie[1] + "</p>")
// document.write("<p>" + komie[2] + "</p>")
// document.write("<p>" + komie[3] + "</p>")
// document.write("<p>" + komie[4] + "</p>")
// document.write("<p>" + komie[5] + "</p>")
// document.write("<p>" + komie[6] + "</p>")
// document.write("<p>" + komie[7] + "</p>")
// document.write("<p>" + komie[8] + "</p>")


// x = 2;
// y = 5
// y **= x



// // console.log(8 !== '8' ? 'shit is true' : 'you capping men' );

// // var user = "Eniire oluwatobiloba Oluwaremilekun Phillips"

// // let age = 23


// // alert( 'my name is' + " " + user + " " + 'I am ' + age + " years old")

// // var entry = {
// //     age: 21,
// //     hasTicket: false,
// // }

// // alert( entry.age >=18 || entry.hasTicket == true );

// // var name = prompt('what is your name')

// // if (name === 'favour') {
// //     alert('Welcome Vizo')
// // }  
// // else if( name === 'Jesus'){
// //     alert('My Lord and Saviour')
// // }
// //   else if( name === 'peter'){
// //     alert('Holy ghost fire')
// // }
// // else{
// //     alert('intruder')
// // }


// // var userAge = prompt('How old are you')
// // // var hasTicket = confirm('Do you have a ticket?')


// // if (userAge < 18) {
// //     alert('Too young for event')
// // } else {
// //     var hasTicket = confirm('Do you have a ticket?')
// //     if (hasTicket) {
// //         alert('Welcome to the party')
// //     } else if (!hasTicket) {
// //         alert('Go buy ticket')
// //     } else {
// //         alert('Welcome to the party')
// //     }
// // }


// // var myAge = prompt('How old are you')

// // if (myAge < 13) {
// //     alert('Thou art a child')
// // } else {
// //     if (myAge <= 19) {
// //         alert('Enjoy your teenage years')
// //     } else{
// //         alert("You an adult")
// //     }

// // }



const nav = document.getElementById('navigation');

document.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled')
    }
}
)