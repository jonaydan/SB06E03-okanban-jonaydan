import List from "./list.model.js";
import Card from "./card.model.js";
import Tag from "./tag.model.js";
import sequelize from "./sequelize.client.js";

// List <> Card
// Relation parent (List) <> enfant (Card) 
List.hasMany(Card, { foreignKey: 'list_id' })
Card.belongsTo(List, { foreignKey: 'list_id' })

// Tag <> Card
// Création d'une table intermédiaire (ici: card_has_tag) qui fait le lien entre Tag et Card
Tag.belongsToMany(Card, { through: 'card_has_tag', foreignKey: 'tag_id' })
Card.belongsToMany(Tag, { through: 'card_has_tag', foreignKey: 'card_id' })

export { List, Card, Tag, sequelize }