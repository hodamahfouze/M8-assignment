//STEP 1
let myMovies = ["The Matrix", "Inception", "Interstellar", "The Dark Knight", "Pulp Fiction"];
console.log(myMovies[1]);


//STEP 2
let movies = new Array(5);
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
console.log(movies[0]);


//STEP 3
let movies = new Array(5);
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
movies[2].splice(2, 0, "The Lord of the Rings");    // not correct
console.log(movies.length);


//STEP 4
let movies =[];
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
delete movies[0];
console.log(movies);


//STEP 5
let movies =[];
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
movies[5] = "Harry Potter";
movies[6] = "Finding Nemo";
for (movie in movies) {
    console.log(movies[movie]);
}


//STEP 6
let movies =[];
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
movies[5] = "Harry Potter";
movies[6] = "Finding Nemo";
for (movie of movies) {
    console.log(movie);
}


//STEP 7
let movies =[];
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
movies[5] = "Harry Potter";
movies[6] = "Finding Nemo";
for (movie of movies) {
    console.log([movie].sort());
}


//STEP 8
let movies =[];
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
movies[5] = "Harry Potter";
movies[6] = "Finding Nemo";

let leastFavMovies = []
leastFavMovies[0] = "Grinch";
leastFavMovies[1] = "Terminator";
leastFavMovies[2] = "Jurassic Park";

for (movie of movies) {
    console.log(`Movies I Like: \n${movies[6]}\n${movies[5]}\n${movies[1]}`);
}

for (movie of leastFavMovies) {
    console.log(`Movies I Regret Watching: \n${leastFavMovies[0]}\n${leastFavMovies[1]}\n${leastFavMovies[2]}`);
}


//STEP 9
let movies =[];
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
movies[5] = "Harry Potter";
movies[6] = "Finding Nemo";

let leastFavMovies = ['Grinch', 'Terminator', 'Jurassic Park'];
movies = movies.concat(leastFavMovies);
console.log(movies.reverse());


//STEP 10
let movies =[];
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
movies[5] = "Harry Potter";
movies[6] = "Finding Nemo";

let leastFavMovies = ['Grinch', 'Terminator', 'Jurassic Park'];
movies = movies.concat(leastFavMovies);
console.log(movies.reverse());
console.log(movies.find(value => {
return value === movies[9] 
}));


//STEP 11
let movies =[];
movies[0] = "The Matrix";
movies[1] = "Inception";
movies[2] = "Interstellar";
movies[3] = "The Dark Knight";
movies[4] = "Pulp Fiction";
movies[5] = "Harry Potter";
movies[6] = "Finding Nemo";

let leastFavMovies = ['Grinch', 'Terminator', 'Jurassic Park'];
movies = movies.concat(leastFavMovies);
console.log(movies.reverse());
console.log(movies.find(value => {
return value === movies[0] 
}));


//STEP 12
let leastFavMovies = ['Grinch', 'Terminator', 'Jurassic Park'];
console.log(leastFavMovies.indexOf('Grinch'), leastFavMovies.indexOf('Terminator'), leastFavMovies.indexOf('Jurassic Park'));
leastFavMovies.splice(0,1,'Miss Congeniality');
leastFavMovies.splice(1, 1, 'Princess Diaries');
leastFavMovies.splice(2, 1, 'Gone with the Wind');
console.log(leastFavMovies);


//STEP 13
let movies =[['Miss Congeniality', 5], ['Princess Diaries', 4], ['Gone with the Wind', 5], ['Speed', 3], ['Pretty Woman', 5]];
movies.filter(movie => {
return typeof movie === 'string';
}) 
let movieNames = movies.map(item => item[0]);{
    for (movie of movieNames) {
        
        console.log(movie);
    }
};


//STEP 14
let employees = ["ZAK", "JESSICA", "MARK", "FRED", "SALLY"];
function showEmployee(arr) {
    console.log(`Employees:\n`)
    for (let i = 0; i < employees.length; i++) {
        console.log(`${employees[i].toUpperCase()}`);
    }
}
showEmployee(employees);


//STEP 15
let filterValues = ([58, '', 'abcd', true, null, false, 0]);
function testData(arr) {
    
    let result = filterValues.filter(value => {
        return typeof value === 'number' || typeof value === 'string' || typeof value === 'boolean'; 
        });{
        console.log(`Result: ${result}`);
        }
    };

testData(filterValues);



//STEP 16
let numArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function randomNum(arr) {
    console.log(`Random Number: ${arr[Math.floor(Math.random() * arr.length)]}`);
}
randomNum(numArray);


//STEP 17

function largestNum(arr) {
    let largest = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;
}
let numArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(`Largest Number: ${largestNum(numArray)}`);