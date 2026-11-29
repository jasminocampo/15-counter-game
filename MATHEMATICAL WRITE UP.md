# 15 Flower Game

## 1. Mathematical Concept

The 15 Flower Game uses **modular arithmetic**, particularly the remainder when a number is divided by 4.

Players can pick 1, 2, or 3 flowers per turn. The goal is to pick the last flower.

## 2. Mathematical Strategy

The key strategy is to make the total number of flowers picked by both players in consecutive turns equal to 4.

- If the opponent picks 1, pick 3.
- If the opponent picks 2, pick 2.
- If the opponent picks 3, pick 1.

Starting with 15 flowers, the player can pick 3 flowers first, leaving 12. By following the strategy, the player aims to leave 8, then 4, and finally 0 flowers for the opponent.

**Example:**

15 − 3 = 12

12 − 4 = 8

8 − 4 = 4

4 − 4 = 0

## 3. Application in the Game

The computer uses the remainder when dividing the remaining flowers by 4 to determine its move.

If the remainder is not zero, the computer picks that number of flowers to leave a multiple of 4. If the remaining number is already divisible by 4, the computer has no guaranteed winning move against an opponent who plays perfectly.

## 4. Conclusion

The game demonstrates how mathematics can be applied to decision-making. Through modular arithmetic and strategic thinking, players can understand number patterns and use them to improve their chances of winning.
