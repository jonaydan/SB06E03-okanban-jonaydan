# Associations sequelize

## Mémo des associations

```js
a.relation(b)
```

| Relation | a | b | Cardinalité | Clé étrangère |
|:--------:|:-:|:-:|:-----------:|:-------------:|
| hasOne | Parent | Enfant | 1 → 1 | Dans l'enfant |
| belongsTo | Enfant | Parent | 1 → 1 ou N → 1 | Dans l'enfant |
| hasMany | Parent | Enfant | 1 → N | Dans l'enfant |
| hasOne | - | - | N → N | Table pivot (intermédiaire) |