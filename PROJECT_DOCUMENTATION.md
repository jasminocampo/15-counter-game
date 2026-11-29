# 15 Flower Game — Project Documentation

## 1. Game overview
The 15 Flower Game is a two-player recreational mathematics game. The player competes against a computer. The game begins with 15 flowers. On each turn, a player may pick 1, 2, or 3 flowers. The player who picks the final flower wins.

## 2. Mathematical idea: modular arithmetic and winning positions
The game uses remainders when dividing by 4 (modular arithmetic). Since a player may remove only 1, 2, or 3 flowers, a useful strategy is to make the total number removed across two consecutive turns equal 4:
- If the opponent picks 1, respond by picking 3.
- If the opponent picks 2, respond by picking 2.
- If the opponent picks 3, respond by picking 1.

Starting from 15, the first player can pick 3 and leave 12. By continuing to make each pair of turns add up to 4, that player can leave 8, then 4, then 0 for the opponent. The last flower is then picked by the player using this strategy.

The computer follows this principle when it can: it picks the remainder when the current number is not divisible by 4, aiming to leave a multiple of 4. If the current number is already a multiple of 4, the player to move does not have a guaranteed winning move against perfect play. The computer makes a legal move, but it cannot guarantee a win from that position.

## 3. How mathematics is integrated into gameplay
The mathematical pattern is part of the actual decisions in the game, not a separate quiz. The player sees a live strategy hint based on the number of flowers remaining. The instructions and in-game explanation show how complementary moves (1 and 3, 2 and 2, or 3 and 1) make groups of four. The computer uses the remainder when dividing by four to choose its move.

## 4. Development process and design choices
The project uses HTML, CSS, and JavaScript and is published through GitHub Pages.
- Initial idea: turn the 15-counter subtraction game into a flower-picking game.
- Interface revision: add a welcome page, How to Play instructions, a first-player choice, and the game screen.
- Visual revision: use a purple vintage botanical theme with cream paper-like panels.
- Gameplay revision: display 15 flowers, allow picks of 1–3, alternate player and computer turns, disable picking controls during the computer turn, and show the winner.
- Mathematics revision: add a live strategy hint and explanation of the multiples-of-four pattern.
- Testing: check both starting-player choices, legal pick buttons, computer response, last-flower result, and Play Again.

## 5. Prompt and development log
Edit this log to match the work you personally completed and the prompts you actually used.

| Stage | Prompt / request | Development change |
|---|---|---|
| 1 | Create a 15-counter subtraction game as a website. | Set up the basic game and GitHub Pages files. |
| 2 | Change the visual theme to purple vintage. | Added a purple and cream design. |
| 3 | Add a welcome page, How to Play page, and Play button. | Added navigation between screens. |
| 4 | Let the player choose who goes first and replace balls with flowers. | Added first-player selection and flower visuals. |
| 5 | Fix the duplicate-screen display. | Replaced the page markup and refreshed linked asset versions. |
| 6 | Improve the game according to the grading rubric. | Added mathematical strategy explanations, live hints, clearer turns, and end-game feedback. |

## 6. Testing checklist
- [ ] Welcome page appears first.
- [ ] How to Play opens and Back returns home.
- [ ] Play opens the first-player selection.
- [ ] Player First begins with the player's turn.
- [ ] Computer First begins with the computer's turn.
- [ ] Player can pick 1, 2, or 3 flowers when that many remain.
- [ ] Buttons are disabled during the computer's turn.
- [ ] The computer never picks more than 3 or more than the remaining flowers.
- [ ] The game ends at exactly 0 flowers and identifies the winner.
- [ ] Play Again returns to first-player selection and resets to 15 flowers.

## 7. Reflection
This project demonstrates how a simple game can use a mathematical pattern to guide decisions. The most important part of the development process was connecting the multiples-of-four strategy to the actual turns. Testing both starting choices and the end-game conditions helps make the game clearer and more reliable.
