let testPeople = [
    {
        name: "Flame",
        interests: ["crab-scorpions", 90, "telekinesis", 5, "adventure", 5]
    },
    {
        name: "Hemlock",
        interests: ["mystery", 70, "code institute", 15, "action", 15]
    },
    {
        name: "Glystystt",
        interests: ["philosophical", 45, "metaphorical", 38, "mystery", 17]
    },
    {
        name: "Arbol",
        interests: ["crab-scorpions", 50, "comedy", 30, "igneous", 20]
    },
    {
        name: "Smoke",
        interests: ["igneous", 34, "sedimentary", 33, "metamorphic", 33]
    },
    {
        name: "Slab",
        interests: ["metamorphic", 43, "igneous", 34, "sedimentary", 23]
    },
    {
        name: "Shadow",
        interests: ["igneous", 48, "sedimentary", 28, "metamorphic", 24]
    },
    {
        name: "Charlet",
        interests: ["cooking", 60, "drama", 30, "comedy", 10]
    },
    {
        name: "Zinc",
        interests: ["philosophical", 40, "action", 40, "metaphorical", 20]
    },
    {
        name: "Qwrohph",
        interests: ["code institute", 34, "action", 33, "philosophical", 33]
    }
];

let people = testPeople.slice();
let minGroupSize = 2;
let maxGroupSize = 3;
console.log(formGroups(people));

function formGroups(people){
    let bestGroups = [];
    let bestScore = 0;
    for (let i=0; i<100000; i++) {
        let peopleCopy = people.slice();
        let groups = [];
        while (peopleCopy.length >= minGroupSize) {
            let group = [];
            let groupSize = randomBetween(minGroupSize, maxGroupSize+1);
            if (groupSize > peopleCopy.length) {
                groupSize = peopleCopy.length;
            }
            for (let j=0; j<groupSize; j++) {
                let personIndex = randomBetween(0, peopleCopy.length);
                group.push(peopleCopy[personIndex]);
                peopleCopy.splice(personIndex, 1);
            }
            groups.push(group);
        }
        let reps = 0;
        while (peopleCopy.length > 0 && reps < 10) {
            reps ++;
            let group = randomBetween(0, groups.length);
            if (group.length < maxGroupSize) {
                let personIndex = randomBetween(0, peopleCopy.length);
                group.push(peopleCopy[personIndex]);
                peopleCopy.splice(personIndex, 1);
            }
        }
        if (peopleCopy.length == 0) {
            let score = getScore(groups);
            if (score > bestScore) {
                bestGroups = groups;
                bestScore = score;
            }
        }
    }
    return {groups: bestGroups, score: bestScore};
}

function getScore(groups){
    let score = 0;
    for (let i=0; i<groups.length; i++) {
        let group = groups[i];
        for (let j=0; j<group.length-1; j++) {
            let person1 = group[j];
            for (let k=j+1; k<group.length; k++) {
                let person2 = group[k];
                for (let l=0; l<person1.interests.length; l+=2) {
                    for (let m=0; m<person2.interests.length; m+=2) {
                        if (person1.interests[l] == person2.interests[m]) {
                            score += person1.interests[l+1]*person2.interests[m+1];
                        }
                    }
                }
            }
        }
    }
    return score;
}

function randomBetween(min, max){
    return Math.floor(Math.random()*(max-min))+min;
}