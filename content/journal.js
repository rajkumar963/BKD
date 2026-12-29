export const articles = [
  {
    slug: 'one-pot-moong-dal-khichdi', type: 'Recipe', image: 'khichdi',
    title: 'One pot, two staples: carrot khichdi',
    summary: 'Rice, moong dal and a carrot make a soft, golden supper for two.',
    items: [2,18,16,13,5],
    sections: [
      ['Gather your ingredients','Measure ⅓ cup each of basmati rice and split moong dal. Rinse and drain both. Dice one carrot into small pieces so it softens alongside the grains. Set out ½ teaspoon cumin seeds, ¼ teaspoon turmeric and a spoonful of ghee or oil.'],
      ['Start with the cumin','Warm the ghee or oil in a deep saucepan over medium heat. When a cumin seed sizzles, add the rest. Stir briefly, then add the carrot, turmeric, rice and dal. Turn everything through the fragrant oil.'],
      ['Simmer until soft','Add 3 cups of water and salt to taste. Bring to a boil, then reduce to a gentle simmer with the lid slightly ajar. Stir occasionally for about 25–35 minutes, adding water if needed, until the dal and rice crush easily against the side of the pan. Loosen with a splash of hot water before serving.']
    ]
  },
  {
    slug: 'assam-chai-for-two', type: 'Tea break', image: 'chai',
    title: 'A little ritual for afternoon chai',
    summary: 'Brew two small cups of Assam chai and put together a biscuit plate.',
    items: [12,1,11,19],
    sections: [
      ['Pick your cups','For two small cups, start with ¾ cup water and ¾ cup milk. Set out a strainer and a small saucepan with enough room for the milk to rise.'],
      ['Build the brew','Bring the water to a simmer. Add 2 teaspoons of loose Assam tea and simmer for a minute. Pour in the milk and add sugar to taste. Bring the mixture just up to a rise, lower the heat and simmer briefly until the colour deepens. Strain straight into the cups.'],
      ['Set the plate','Pair the chai with butter biscuits for dipping or a small bowl of roasted peanuts for something savoury. Set the biscuits out just before pouring so they keep their snap.']
    ]
  },
  {
    slug: 'plan-your-pantry', type: 'Shopping guide', image: 'pantry',
    title: 'A pantry list you’ll actually use',
    summary: 'Turn a quick shelf check into a grocery list that fits your week.',
    items: [10,2,18,5,13],
    sections: [
      ['Start with three meals','Write down three meals you regularly cook. For dal and rice, check the dal, rice, turmeric and cumin. For roti, check the atta. Starting with meals makes it easier to spot the one missing ingredient.'],
      ['Check the open pack','Look inside opened packets before adding replacements to your list. Keep older packs in front of newer ones and retain the original label when you decant into a jar.'],
      ['Choose the pack size','Divide the price by the pack weight to compare like with like. A 5 kg pack makes sense when you have the shelf space and use it regularly. Keep occasional ingredients in smaller quantities and revisit your list after a week of cooking.']
    ]
  },
  {
    slug: 'keep-vegetables-fresh', type: 'Kitchen tip', image: 'storage',
    title: 'Where every vegetable wants to live',
    summary: 'Fridge, counter or dark cupboard? A simple way to sort the sabzi bag.',
    items: [24,16,0,26,27,28],
    sections: [
      ['Keep these out of the fridge','Potatoes and onions like a dark, airy place. Keep them in separate baskets, because onions can make potatoes sprout sooner. Leave tomatoes on the counter until they are ripe, away from direct sun.'],
      ['Send these to the crisper','Carrots, capsicum and broccoli stay crisp in the vegetable drawer. Use a breathable bag or a cloth so moisture does not collect. If carrots come with leaves, trim them off before storing.'],
      ['Wash later, not sooner','Extra moisture speeds up spoilage. Brush off loose soil when you get home and wash vegetables just before you cook. If you prefer to wash first, dry everything fully before it goes into the fridge.'],
      ['Cook in the right order','Plan the first meals of the week around broccoli and ripe tomatoes. Leave carrots and potatoes for later in the week, since they keep longer.']
    ]
  },
  {
    slug: 'read-a-grocery-label', type: 'Shopping guide', image: 'labels',
    title: 'How to read a grocery label in a minute',
    summary: 'Five things to check on the pack before it goes into your basket.',
    items: [37,34,12,49,46],
    sections: [
      ['Check the dates first','Look for the manufacturing date and the best before or use by date. For something you use slowly, such as a whole spice, pick the pack with the most time left.'],
      ['Compare the unit price','A larger pack is often cheaper per gram, though not always. Each product here shows a price per 100 g, 100 ml or piece, so you can compare two sizes fairly.'],
      ['Read the first three ingredients','Ingredients are listed in descending order by weight. The first few tell you most of what is inside. A single-ingredient staple such as dal should have a very short list.'],
      ['Look for the symbols','In India, a green mark shows vegetarian food and a brown mark shows non-vegetarian food. Packaged food also carries an FSSAI licence number. If you have an allergy, read the allergen statement every time, even on a familiar pack.']
    ]
  },
  {
    slug: 'five-weekday-breakfasts', type: 'Meal ideas', image: 'breakfast',
    title: 'Five weekday breakfasts from one basket',
    summary: 'Bagels, eggs, bananas and curd, turned into a different plate every morning.',
    items: [33,30,8,31,32,9,17],
    sections: [
      ['Monday and Tuesday','Start with a toasted bagel, butter and a sliced banana. On Tuesday, make masala omelettes with two eggs, chopped tomato and a pinch of red chilli powder, and tuck them between slices of toast.'],
      ['Wednesday and Thursday','Whisk curd until smooth and top it with banana and a spoonful of raisins. On Thursday, boil the eggs the night before, then slice them over buttered toast with salt and black pepper.'],
      ['Friday','Finish the bagels with a quick paneer bhurji. Crumble the paneer into a pan with a little butter, turmeric, tomato and capsicum. Cook for a few minutes and pile it on.'],
      ['Shop once','Buy bread, curd and bagels close to the day you need them and check the date on each pack. Eggs and butter will comfortably cover the week in the fridge.']
    ]
  }
];

export function readingTime({ summary, sections }) {
  return Math.max(1, Math.round([summary, ...sections.flat()].join(' ').split(/\s+/).length / 200));
}
