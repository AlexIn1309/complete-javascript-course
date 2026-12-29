'use strict';

// Data needed for a later exercise
const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFoods = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);

//================================================================
// 118. Enhanced Object Literals
//================================================================
const weekDays = ['Lunes','Martes','Miercoles','Jueves','Viernes','Sabado','Domingo'];
const openingHours = {
	[weekDays[3]]: {
		open: 12,
		close: 22,
	},
	[weekDays[4]]: {
		open: 11,
		close: 23,
	},
	[weekDays[5]]: {
		open: 0, // Open 24 hours
		close: 24,
	},
};

// Data needed for first part of the section
const restaurant = {
	name: 'Classico Italiano',
	location: 'Via Angelo Tavanti 23, Firenze, Italy',
	categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
	starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
	mainMenu: ['Pizza', 'Pasta', 'Risotto'],
	// ES6 enhanced object literals
	openingHours,


	// Nueva manera de definir funciones
	order(starterIndex, mainIndex){
		return [this.starterMenu[starterIndex],this.mainMenu[mainIndex] ]
	},

	// Antigua manera de definir funciones
	orderDelivery: function ({ starterIndex = 1, mainIndex = 0, time = '20:00', address}){
		console.log(`Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}`);
	},

	orderPasta: function (ingredient1,ingredient2,ingredient3){
		console.log(`Here is your delicious pasta with ${ingredient1},${ingredient2} and ${ingredient3}`);
	},

	orderPizza: function(mainIngredient,...otherIngredients){
		console.log(mainIngredient);
		console.log(otherIngredients);
	},
};

//================================================================
// 119. Optional Chaining (?.)
//================================================================
// This is also a newst function for objects and arrays

if(restaurant.openingHours && restaurant.openingHours.mon)console.log(restaurant.openingHours.mon.open);

// OPTIONAL CHAINING
console.log(restaurant.openingHours.mon?.open); // If the propertie exits, it opens it, but if not, it doesn't
console.log(restaurant.openingHours?.mon?.open); // In a few more properties, more than just one

// EXAMPLE REAL WORLD

const myDays = ['Lunes','Martes','Miercoles','Jueves','Viernes','Sabado','Domingo'];
for(const dia of myDays){
	console.log();
	const abriendo = restaurant.openingHours[dia]?.open ?? 'closed';
	console.log(`On ${dia}, we open at ${abriendo}`);
}

// METHODS
console.log(restaurant.order?.(0,1) ?? 'Method does not exist');
console.log(restaurant.orderRisotto?.(0,1) ?? 'Method does not exist');
// Array: Check if an array is empty
const users = [{name: 'Alejandro', email: 'Hola@icloud.net'}];
// This is the small way
console.log(users[0]?.name ?? 'User array empty');
// This is the long way
if(users.length > 0){
	console.log(users[0].name);
}else{
	console.log(`User array is empty`);
}


/*
//================================================================
// 117. Looping Arrays: The for-of loop
//================================================================
const menu = [...restaurant.starterMenu,...restaurant.mainMenu];

for(const miItem of menu)console.table(miItem);

// Tambien se puede utilizar el index y no solamente el elemento
console.log(`Manera Antigua con index`);
for(const miItem of menu.entries()){
	console.log(`${miItem[0] + 1}: ${miItem[1]}`);
}
console.log(`Manera Moderna con desestructuracion:`);
for(const [indice,miItem] of menu.entries()){
	console.log(`${indice+1}: ${miItem}`);
}


*/




/* CODING CHALLENGE 1: 
 * We're building a football betting app (soccer for my American friends �)!
 * Suppose we get data from a web service about a certain game ('game' variable 
 * on the next page). In this challenge we're gonna work with that data.*/

/* TASKS:
 * 1. Create one player array for each team (variables 'players1'
 * and 'players2')
 * 2. The first player in any player array is the goalkeeper and the others
 * are field players. For Bayern Munich (team 1) create one variable ('gk')
 * with the goalkeeper's name, and one array ('fieldPlayers') with all
 * the remaining 10 field players*/

const game = {
	team1: 'Bayern Munich',
	team2: 'Borrussia Dortmund',
	players: [
		[
			'Neuer',
			'Pavard',
			'Martinez',
			'Alaba',
			'Davies',
			'Kimmich',
			'Goretzka',
			'Coman',
			'Muller',
			'Gnarby',
			'Lewandowski',
		],
		[
			'Burki',
			'Schulz',
			'Hummels',
			'Akanji',
			'Hakimi',
			'Weigl',
			'Witsel',
			'Hazard',
			'Brandt',
			'Sancho',
			'Gotze',
		],
	],
	scores: '4:0',
	scored: ['Lewandowski', 'Gnarby','Lewandowski','Hummels'],
	date: 'Nov 9th, 2037',
	odds: {
		team1: 1.33,
		x: 3.25,
		team2: 6.5,
	},
};

// 1. Create one player array for each team (variables 'players1' and 'players2')
const [players1,players2] = game.players;
//console.table(players1,players2);
	
/* 2. The first player in any player array is the goalkeeper and the others
 * are field players. For Bayern Munich (team 1) create one variable ('gk')
 * with the goalkeeper's name, and one array ('fieldPlayers') with all
 * the remaining 10 field players */

const [gk, ...fieldPlayers] = players1;
//console.log(`The goalKeeper is ${gk}`);

// 3. Create an array 'allPlayers' containing all players of both teams (22 players)

const allPlayers = [...players1,...players2];
//console.table(allPlayers);

/* 4. During the game, Bayern Munich (Team 1) used 3 substitute players. So create a
 * new array ('players1Final') containing all the original team 1 players plus
 * 'Thiago','Coutinho','Perisic' */

const players1Final = [...players1,'Thiago','Coutinho','Perisic'];
//console.table(players1Final);

/* 5. Based on the game.odds object, create one variable for each odd
 * (called 'team1','draw' and 'team2')*/

const {odds:{team1,x: draw,team2}} = game;
//console.table(team1,draw,team2);

/* 6. Write a function ('printGoals') that receives an arbitrary number of player
 * names (not an array) and prints each of them to the console, along with the
 * number of goals that were scored in total (number of player names passed in)*/
const printGoals = (...players) => {
	console.log(`${players.length} goals were scored`);
};

//printGoals('Davies','Muller','Lewandowski','Kimmich');
//printGoals('Muller','Lewandowski');
//printGoals(game.scored);

/* 7. The team with the lower odd is more likely to win. Print to the console
 * which team is more likely to win, without using an if/else 
 * statement or the ternary operator*/

//team1 < team2 && console.log('Team 1 is more likely to win');
//team1 > team2 && console.log('Team 1 is more likely to win');




/*

const rest1 = {
	name: 'Capri',
	numGuests: 20,
};

const rest2 = {
	name: 'La Piazza',
	owner: 'Oswaldo Moran',
};


//rest1.numGuests = rest1.numGuests || 11;
//rest2.numGuests = rest2.numGuests || 11;

//rest1.numGuests ||= 10;
//rest2.numGuests ||= 11;

rest1.numGuests ??= 10;
rest2.numGuests ??= 11;

//rest1.owner = rest1.owner && '<ANONYMOUS>';
//rest2.owner = rest2.owner && '<ANONYMOUS>';
rest1.owner &&= '<ANONYMOUS>';
rest2.owner &&= '<ANONYMOUS>';

console.log(rest1);
console.log(rest2);


*/


