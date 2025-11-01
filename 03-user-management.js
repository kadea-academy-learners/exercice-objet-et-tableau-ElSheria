// Crée une fonction whoIsAdmin qui affiche les noms des utilisateurs qui sont admin qui prends en paramètre un tableau d'objet d'utilisateurs .
// Chaque objet utilisateur a les propriétés suivantes :
// - nom (string)
// - age (number)
// - estAdmin (boolean)
// La fonction doit retourner un tableau contenant les noms des utilisateurs qui sont admin.

function whoIsAdmin(utilisateurs) {
	const admins = utilisateurs.filter(user => user.estAdmin === true);
    return admins.map(user => user.nom);
}

const utilisateurs = [
    { nom: "Alice", age: 20, estAdmin: true },
    { nom: "Bob", age: 19, estAdmin: true },
    { nom: "Charlie", age: 25, estAdmin: false },
];
console.log(whoIsAdmin(utilisateurs));

module.exports = {
	whoIsAdmin,
};


