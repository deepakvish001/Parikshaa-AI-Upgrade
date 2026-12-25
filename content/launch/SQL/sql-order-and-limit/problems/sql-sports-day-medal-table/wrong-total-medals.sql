SELECT house, gold, silver, bronze
FROM medals
ORDER BY gold + silver + bronze DESC, house;
