// Member 1: food dataset. Approximate values per serving.
// name | serving | kcal | protein | carbs | fat | fibre
const FOODS = `Chapati|1 medium|100|3|18|2|3
Cooked rice|1 cup|205|4|45|0.4|0.6
Brown rice|1 cup|215|5|45|1.8|3.5
Jowar bhakri|1 piece|120|3.5|25|1|3
Bajra bhakri|1 piece|130|4|24|2|4
Plain paratha|1 piece|200|4|28|8|3
Poha|1 plate|250|5|45|6|2
Milk coffee|1 cup|90|3|12|3|0
Black coffee|1 cup|5|0.3|0|0|0
Filter coffee|1 cup|100|3|13|4|0
Cold coffee|1 glass|220|7|32|7|0
Black tea|1 cup|2|0|0.5|0|0
Green tea|1 cup|2|0|0|0|0
Lemon water with sugar|1 glass|60|0|16|0|0
Sugarcane juice|1 glass|180|0.5|45|0|0
Orange juice|1 glass|110|2|26|0.5|0.5
Mango lassi|1 glass|240|7|42|5|1
Banana milkshake|1 glass|250|8|40|7|2
Mango|1 medium|200|3|50|1|5
Orange|1 medium|60|1|15|0|3
Papaya|1 bowl|60|1|15|0|2.5
Watermelon|1 bowl|45|1|11|0|0.6
Grapes|1 bowl|100|1|27|0|1.4
Pomegranate|1 bowl|125|2.5|28|1.5|6
Dates|3 pieces|70|0.5|18|0|2
Cashews|10 pieces|90|3|5|7|0.5
Walnuts|4 halves|52|1.2|1|5|0.5
Cornflakes with milk|1 bowl|220|8|35|5|1
Instant noodles|1 pack|310|7|44|12|2
Butter|1 tsp|36|0|0|4|0
Ghee|1 tsp|45|0|0|5|0
Sugar|1 tsp|16|0|4|0|0
Jaggery|1 tsp|20|0|5|0|0
Honey|1 tbsp|64|0|17|0|0
Cheese slice|1 slice|60|4|1|5|0
Peanut butter|1 tbsp|95|4|3|8|1
Boiled corn|1 piece|100|3|22|1.5|2.5
French fries|1 plate|310|3.5|41|15|4
Pizza|1 slice|270|11|33|10|2
Veg burger|1 piece|350|10|45|14|4
Potato chips|30 g|160|2|15|10|1
Chocolate|1 small bar|210|3|24|12|2
Ice cream|1 scoop|140|2.5|16|7|0.5
Cake|1 slice|260|3|36|12|1
Upma|1 bowl|230|6|35|7|3
Idli|2 pieces|120|4|24|0.5|1.5
Plain dosa|1 medium|170|4|29|4|1.5
Oats porridge|1 bowl|160|6|27|3|4
Nachni bhakri|1 piece|120|3|24|1.5|4
Rice bhakri|1 piece|140|2.5|30|0.5|1
Puri|2 pieces|200|4|24|10|2
Bhatura|1 piece|290|6|38|13|2
Butter naan|1 piece|310|8|45|11|2
Tandoori roti|1 piece|120|4|24|1|3
Aloo paratha|1 piece|260|5|36|11|3
Paneer paratha|1 piece|300|11|32|14|3
Thepla|2 pieces|240|6|30|11|4
Puran poli|1 piece|300|7|52|7|4
Jeera rice|1 cup|240|4|44|5|1
Curd rice|1 bowl|220|6|35|6|1
Lemon rice|1 plate|280|5|45|9|2
Veg pulao|1 plate|260|6|42|8|3
Veg biryani|1 plate|320|7|50|10|4
Chicken biryani|1 plate|450|22|55|15|3
Egg biryani|1 plate|400|15|54|13|3
Khichdi|1 bowl|220|8|36|5|4
Masale bhat|1 plate|290|6|45|9|3
Fried rice|1 plate|330|7|52|10|3
Sabudana khichdi|1 plate|350|5|55|13|2
Thalipeeth|1 piece|200|6|28|7|4
Misal pav|1 plate|450|16|58|17|11
Pav bhaji|1 plate|420|10|60|16|8
Kanda poha|1 plate|270|5|46|7|3
Sheera|1 bowl|320|4|48|12|1
Medu vada|2 pieces|260|7|28|13|3
Uttapam|1 piece|200|5|34|5|2
Masala dosa|1 piece|330|7|52|11|4
Rava dosa|1 piece|220|4|32|8|1
Appam|2 pieces|240|4|46|4|1
Puttu|1 piece|250|5|48|4|3
Pongal|1 bowl|300|8|44|10|2
Besan chilla|2 pieces|220|10|24|9|4
Moong dal chilla|2 pieces|200|11|26|5|4
Dhokla|3 pieces|160|7|24|4|2
Khandvi|6 pieces|180|7|18|9|2
Handvo|1 piece|220|7|30|8|3
Varan bhaat|1 plate|300|10|56|4|4
Dal fry|1 bowl|180|9|22|6|5
Dal makhani|1 bowl|280|10|28|14|7
Kadhi|1 bowl|130|5|10|8|1
Amti|1 bowl|150|8|20|4|4
Matki usal|1 bowl|180|10|24|5|7
Chana usal|1 bowl|220|11|30|6|8
Pithla|1 bowl|200|8|18|11|3
Zunka|1 bowl|250|9|22|14|5
Lobia curry|1 bowl|190|11|28|4|7
Kala chana curry|1 bowl|220|11|30|6|9
Paneer butter masala|1 bowl|350|13|12|28|2
Matar paneer|1 bowl|280|13|16|19|4
Paneer bhurji|1 bowl|300|18|8|22|2
Bharli vangi|1 bowl|220|5|16|16|6
Bhindi sabzi|1 bowl|140|3|12|9|5
Aloo gobi|1 bowl|170|4|20|9|4
Baingan bharta|1 bowl|150|3|14|10|5
Methi sabzi|1 bowl|120|4|10|8|4
Palak sabzi|1 bowl|110|4|9|7|4
Cabbage sabzi|1 bowl|110|3|12|6|4
Beans sabzi|1 bowl|120|3|13|7|5
Lauki sabzi|1 bowl|100|2|11|6|3
Veg kurma|1 bowl|230|5|18|16|5
Egg curry|1 bowl|240|13|9|17|2
Egg bhurji|1 bowl|210|13|4|16|1
Mutton curry|1 bowl|320|24|7|22|1
Chicken tikka|6 pieces|240|32|5|10|1
Butter chicken|1 bowl|400|24|12|28|2
Fish fry|2 pieces|280|24|8|17|0
Prawn curry|1 bowl|220|20|8|12|1
Koshimbir|1 bowl|70|3|8|3|2
Cucumber raita|1 bowl|90|4|7|5|1
Papad|1 piece|45|3|6|1|1
Pickle|1 tbsp|40|0|2|3.5|1
Green chutney|2 tbsp|20|1|3|0.5|1
Coconut chutney|2 tbsp|90|1|4|8|2
Kanda bhaji|1 plate|320|7|32|18|4
Batata vada|2 pieces|300|6|38|14|4
Sabudana vada|2 pieces|340|4|42|18|2
Kachori|1 piece|250|5|28|13|3
Dabeli|1 piece|300|7|45|10|3
Bhel puri|1 plate|250|6|42|7|4
Sev puri|1 plate|300|6|38|14|4
Pani puri|6 pieces|220|4|34|8|3
Veg sandwich|1 piece|250|7|36|9|4
Veg momos|6 pieces|220|6|38|5|3
Veg noodles|1 plate|380|8|55|14|4
Chivda|30 g|150|3|16|8|2
Makhana|30 g|105|3|23|0.5|4
Gulab jamun|2 pieces|300|4|45|12|0.5
Jalebi|2 pieces|300|2|50|11|0
Modak|2 pieces|260|4|42|9|2
Besan ladoo|1 piece|190|4|22|10|1.5
Rice kheer|1 bowl|270|7|40|9|0.5
Shrikhand|1 bowl|300|8|45|10|0
Sweet lassi|1 glass|180|6|28|5|0
Coconut water|1 glass|45|1.5|9|0.5|2.5
Bread|2 slices|150|5|28|2|1.5
Brown bread|2 slices|145|7|24|2|4
Toor dal|1 bowl|150|9|20|4|5
Moong dal|1 bowl|140|9|19|3|4
Rajma curry|1 bowl|210|10|30|6|8
Chole|1 bowl|240|10|32|8|9
Sprouts salad|1 bowl|100|8|15|1|5
Sambar|1 bowl|130|6|18|4|4
Paneer|100 g|290|18|4|22|0
Curd|1 bowl|95|5|7|5|0
Milk|1 glass|150|8|12|8|0
Buttermilk|1 glass|40|2|5|1|0
Boiled egg|1 egg|78|6|0.6|5|0
Omelette|2 eggs|190|13|1|15|0
Chicken curry|1 bowl|250|22|6|15|1
Grilled chicken|100 g|165|31|0|4|0
Fish curry|1 bowl|220|20|6|13|1
Soya chunk curry|1 bowl|180|18|14|6|5
Mixed veg sabzi|1 bowl|140|3|14|8|4
Palak paneer|1 bowl|260|13|9|19|3
Potato sabzi|1 bowl|180|3|26|7|3
Green salad|1 plate|35|1.5|7|0.2|2.5
Banana|1 medium|105|1.3|27|0.4|3
Apple|1 medium|95|0.5|25|0.3|4
Guava|1 medium|60|2.5|13|0.9|5
Roasted chana|30 g|110|6|17|2|5
Peanuts|30 g|170|8|5|14|2.5
Almonds|10 pieces|70|2.5|2.5|6|1.5
Samosa|1 piece|260|4|28|15|2
Vada pav|1 piece|290|7|40|12|3
Biscuits|4 pieces|180|2.5|26|7|0.5
Tea with milk|1 cup|70|2|10|2.5|0
Soft drink|1 can|140|0|39|0|0`.split('\n').map((row, id) => {
  const [name, serving, ...n] = row.split('|');
  const [calories, protein, carbs, fat, fibre] = n.map(Number);
  const tags = [];
  if (protein >= 8) tags.push('Protein-rich');
  if (fibre >= 4) tags.push('Fibre-rich');
  if (carbs >= 25) tags.push('Carb-rich');
  if (fat >= 12) tags.push('Fat-rich');
  return { id, name, serving, calories, protein, carbs, fat, fibre, tags };
});
