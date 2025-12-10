import { Card, List, Tag, sequelize } from "../models/index.js"

// Création des listes
const shoppingList = await List.create({ title: "Liste des courses", position: 1  })
const studentsList = await List.create({ title: "Liste des apprenants", position: 2 })
const birthdaysList = await List.create({ title: "Liste des anniversaire", position: 3 })

// Création des cartes
await Card.create({ content: "Café", color: "#5c3715", position: 1, list_id: shoppingList.id })
await Card.create({ content: "Thé", color: "#0d3d0f", position: 2, list_id: shoppingList.id })
await Card.create({ content: "Reblochon savoyard", position: 3, list_id: shoppingList.id})

const momBirthday = await Card.create({ content: "Maman le 01/01/1970", position: 1, list_id: birthdaysList.id })
await Card.create({ content: "Mamie le 01/01/1940", position: 2, list_id: birthdaysList.id })

await Card.create({ content: "John Doe", position: 1, list_id: studentsList.id })

// Création des Tags
const urgentTag = await Tag.create({ name: "Urgent", color: "#b90000" })
const ecoTag = await Tag.create({ name: "Eco-responsable", color: "#009c00"})

// Associer des Tags au Cards
await momBirthday.addTag(urgentTag)
await momBirthday.addTag(ecoTag)

// On ferme la connexion
await sequelize.close()