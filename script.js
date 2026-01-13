// ===================================
// GAME STATE MANAGEMENT
// ===================================
const gameState = {
    playerLevel: 1,
    currentXP: 0,
    maxXP: 100,
    completedModules: [],
    completedChallenges: [],
    achievements: ['first-steps'],
    streak: 0
};

// ===================================
// PARTICLE ANIMATION
// ===================================
function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = `rgba(0, 240, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.strokeStyle = `rgba(0, 240, 255, ${0.1 * (1 - distance / 100)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ===================================
// XP & LEVELING SYSTEM
// ===================================
function addXP(amount) {
    gameState.currentXP += amount;

    // Check for level up
    while (gameState.currentXP >= gameState.maxXP) {
        gameState.currentXP -= gameState.maxXP;
        gameState.playerLevel++;
        gameState.maxXP = Math.floor(gameState.maxXP * 1.5);
        showLevelUpNotification();
    }

    updateXPDisplay();
    saveGameState();
}

function updateXPDisplay() {
    const xpFill = document.getElementById('xp-fill');
    const currentXPEl = document.getElementById('current-xp');
    const maxXPEl = document.getElementById('max-xp');
    const levelEl = document.getElementById('player-level');

    const percentage = (gameState.currentXP / gameState.maxXP) * 100;
    xpFill.style.width = `${percentage}%`;
    currentXPEl.textContent = gameState.currentXP;
    maxXPEl.textContent = gameState.maxXP;
    levelEl.textContent = gameState.playerLevel;
}

function showLevelUpNotification() {
    const notification = document.createElement('div');
    notification.className = 'level-up-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">🎉</div>
            <h3>Level Up!</h3>
            <p>You've reached Level ${gameState.playerLevel}!</p>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease forwards';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// ===================================
// NAVIGATION
// ===================================
function scrollToModules() {
    document.getElementById('modules').scrollIntoView({ behavior: 'smooth' });
}

function openPlayground() {
    document.getElementById('playground').scrollIntoView({ behavior: 'smooth' });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===================================
// MODULE SYSTEM
// ===================================
const moduleContent = {
    setup: {
        title: 'Python Setup & Environment',
        icon: '🎯',
        lessons: [
            {
                title: 'What is Python?',
                content: `
                    <h3>🐍 Welcome to Python!</h3>
                    <p>Python is like the Swiss Army knife of programming languages - versatile, powerful, and beginner-friendly!</p>
                    
                    <div class="info-box">
                        <h4>Why Python?</h4>
                        <ul>
                            <li>🎮 <strong>Easy to Learn:</strong> Clean syntax that reads like English</li>
                            <li>⚡ <strong>Powerful:</strong> Used by Google, Netflix, NASA, and more</li>
                            <li>🌍 <strong>Versatile:</strong> Web dev, AI, data science, games, automation</li>
                            <li>👥 <strong>Community:</strong> Millions of developers worldwide</li>
                        </ul>
                    </div>
                    
                    <div class="code-example">
                        <h4>Your First Python Code:</h4>
                        <pre><code>print("Hello, World!")
print("I'm learning Python!")
print("Let's level up! 🚀")</code></pre>
                    </div>
                    
                    <p>Think of Python as your character in a game - the more you practice, the stronger you become!</p>
                `,
                xp: 10
            },
            {
                title: 'Installing Python',
                content: `
                    <h3>⚙️ Setting Up Your Weapons</h3>
                    <p>Before we start coding, we need to install Python on your computer.</p>
                    
                    <div class="step-box">
                        <h4>Installation Steps:</h4>
                        <ol>
                            <li>Visit <a href="https://www.python.org" target="_blank">python.org</a></li>
                            <li>Download Python 3.x (latest version)</li>
                            <li>Run the installer</li>
                            <li>✅ <strong>IMPORTANT:</strong> Check "Add Python to PATH"</li>
                            <li>Click "Install Now"</li>
                        </ol>
                    </div>
                    
                    <div class="tip-box">
                        <h4>💡 Pro Tip:</h4>
                        <p>After installation, open your terminal/command prompt and type:</p>
                        <pre><code>python --version</code></pre>
                        <p>You should see something like "Python 3.x.x" - that means you're ready to go!</p>
                    </div>
                `,
                xp: 10
            },
            {
                title: 'Your First Program',
                content: `
                    <h3>🎮 First Quest Complete!</h3>
                    <p>Let's write your first Python program and see the magic happen!</p>
                    
                    <div class="challenge-box">
                        <h4>Challenge: Hello Champion</h4>
                        <p>Create a file called <code>hello.py</code> and add this code:</p>
                        <pre><code>name = input("What's your name, champion? ")
print(f"Welcome to Python Quest, {name}!")
print("Get ready to level up! 🚀")</code></pre>
                    </div>
                    
                    <div class="step-box">
                        <h4>How to Run:</h4>
                        <ol>
                            <li>Save the file as <code>hello.py</code></li>
                            <li>Open terminal/command prompt</li>
                            <li>Navigate to the file location</li>
                            <li>Type: <code>python hello.py</code></li>
                            <li>Press Enter and watch the magic! ✨</li>
                        </ol>
                    </div>
                    
                    <p>🏆 Congratulations! You've just run your first Python program!</p>
                `,
                xp: 15
            }
        ]
    },
    basics: {
        title: 'Python Basics',
        icon: '⚡',
        lessons: [
            {
                title: 'Variables - Your Inventory',
                content: `
                    <h3>🎒 Variables: Your Coding Inventory</h3>
                    <p>Just like in games where you store items in your inventory, variables store data in Python!</p>
                    
                    <div class="code-example">
                        <h4>Creating Variables:</h4>
                        <pre><code># Think of variables as labeled boxes
player_name = "Champion"
health_points = 100
level = 1
is_ready = True

print(f"{player_name} - HP: {health_points} - Level: {level}")</code></pre>
                    </div>
                    
                    <div class="info-box">
                        <h4>Variable Naming Rules:</h4>
                        <ul>
                            <li>✅ Use letters, numbers, and underscores</li>
                            <li>✅ Start with a letter or underscore</li>
                            <li>✅ Use descriptive names: <code>player_score</code> not <code>ps</code></li>
                            <li>❌ No spaces (use underscores instead)</li>
                            <li>❌ No special characters (@, #, $, etc.)</li>
                        </ul>
                    </div>
                    
                    <div class="tip-box">
                        <h4>🎮 Gaming Analogy:</h4>
                        <p>Variables are like your character stats - they can change as you play!</p>
                        <pre><code>score = 0        # Starting score
score = score + 10   # Gained points!
score += 5       # Shorthand for adding
print(score)     # Output: 15</code></pre>
                    </div>
                `,
                xp: 20
            },
            {
                title: 'Print & Input',
                content: `
                    <h3>💬 Talking to Your Program</h3>
                    <p>Communication is key! Learn to output messages and get user input.</p>
                    
                    <div class="code-example">
                        <h4>Print Function - Output:</h4>
                        <pre><code>print("Hello, World!")
print("Score:", 100)
print("Level", 5, "unlocked!")

# F-strings (modern way)
name = "Player1"
score = 9999
print(f"{name} scored {score} points!")</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>Input Function - Getting Data:</h4>
                        <pre><code># Ask for player name
player_name = input("Enter your name: ")
print(f"Welcome, {player_name}!")

# Ask for age (convert to number)
age = int(input("Enter your age: "))
print(f"You are {age} years old!")</code></pre>
                    </div>
                    
                    <div class="challenge-box">
                        <h4>⚔️ Mini Challenge:</h4>
                        <p>Create a character creator that asks for name, class, and level!</p>
                        <pre><code>name = input("Character name: ")
char_class = input("Class (Warrior/Mage/Rogue): ")
level = int(input("Starting level: "))

print(f"\\n🎮 Character Created!")
print(f"Name: {name}")
print(f"Class: {char_class}")
print(f"Level: {level}")</code></pre>
                    </div>
                `,
                xp: 20
            },
            {
                title: 'Comments - Code Documentation',
                content: `
                    <h3>📝 Comments: Leave Notes for Yourself</h3>
                    <p>Comments are like strategy notes - they help you (and others) understand your code!</p>
                    
                    <div class="code-example">
                        <h4>Single-Line Comments:</h4>
                        <pre><code># This is a comment - Python ignores it
player_health = 100  # Starting health

# Use comments to explain WHY, not WHAT
# Good: Calculate damage with critical hit bonus
damage = base_damage * 1.5

# Bad: Set x to 5
x = 5</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>Multi-Line Comments:</h4>
                        <pre><code>"""
This is a multi-line comment.
Use it for longer explanations.
Great for documenting functions!
"""

def calculate_score(kills, deaths, assists):
    """
    Calculate player score based on KDA.
    Formula: (kills + assists) * 10 - deaths * 5
    """
    return (kills + assists) * 10 - deaths * 5</code></pre>
                    </div>
                    
                    <div class="tip-box">
                        <h4>💡 Best Practices:</h4>
                        <ul>
                            <li>Comment complex logic</li>
                            <li>Explain your reasoning</li>
                            <li>Update comments when code changes</li>
                            <li>Don't over-comment obvious things</li>
                        </ul>
                    </div>
                `,
                xp: 15
            }
        ]
    },
    types: {
        title: 'Data Types & Structures',
        icon: '🎲',
        lessons: [
            {
                title: 'Numbers - Your Stats',
                content: `
                    <h3>🔢 Numbers: The Foundation of Gaming</h3>
                    <p>In games, everything is numbers - health, damage, score, coordinates!</p>
                    
                    <div class="code-example">
                        <h4>Integers (Whole Numbers):</h4>
                        <pre><code>health = 100
level = 15
score = 9999
kills = 42

# Math operations
total_damage = 50 + 25  # Addition: 75
remaining_health = 100 - 30  # Subtraction: 70
double_points = 10 * 2  # Multiplication: 20
half_value = 100 / 2  # Division: 50.0</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>Floats (Decimal Numbers):</h4>
                        <pre><code>critical_multiplier = 1.5
accuracy = 0.85  # 85%
pi = 3.14159

# Useful for calculations
damage = 50 * critical_multiplier  # 75.0
hit_chance = accuracy * 100  # 85.0</code></pre>
                    </div>
                    
                    <div class="info-box">
                        <h4>🎮 Gaming Math Examples:</h4>
                        <pre><code># Calculate KDA ratio
kills = 10
deaths = 3
assists = 5
kda = (kills + assists) / deaths  # 5.0

# Experience to next level
current_xp = 750
xp_needed = 1000
progress = (current_xp / xp_needed) * 100  # 75.0%</code></pre>
                    </div>
                `,
                xp: 25
            },
            {
                title: 'Strings - Text Power',
                content: `
                    <h3>📜 Strings: The Power of Text</h3>
                    <p>Strings are how we handle text - names, messages, dialogue!</p>
                    
                    <div class="code-example">
                        <h4>Creating Strings:</h4>
                        <pre><code>player_name = "DragonSlayer"
message = 'Quest completed!'
dialogue = """
The ancient wizard says:
'Welcome, brave adventurer!
Your journey begins now.'
"""

print(player_name)
print(message)</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>String Operations:</h4>
                        <pre><code># Concatenation (joining)
greeting = "Hello, " + "Champion!"
full_name = "Player" + "123"

# Repetition
separator = "=" * 20  # ====================
cheer = "Go! " * 3  # Go! Go! Go! 

# Length
name = "PythonMaster"
name_length = len(name)  # 12

# Case changes
shout = "victory!".upper()  # VICTORY!
whisper = "QUIET".lower()  # quiet</code></pre>
                    </div>
                    
                    <div class="challenge-box">
                        <h4>⚔️ String Challenge:</h4>
                        <pre><code># Create a game banner
player = "Champion"
level = 50
title = "Legendary Warrior"

banner = "=" * 30
print(banner)
print(f"🏆 {player} - Level {level}")
print(f"⚔️  {title}")
print(banner)</code></pre>
                    </div>
                `,
                xp: 25
            },
            {
                title: 'Lists - Your Arsenal',
                content: `
                    <h3>📦 Lists: Collect Everything!</h3>
                    <p>Lists are like your inventory - they can hold multiple items!</p>
                    
                    <div class="code-example">
                        <h4>Creating Lists:</h4>
                        <pre><code># Inventory system
inventory = ["Sword", "Shield", "Potion", "Map"]
scores = [100, 250, 180, 300]
mixed = ["Player1", 42, True, 99.9]

# Accessing items (0-indexed)
first_item = inventory[0]  # "Sword"
last_item = inventory[-1]  # "Map"

print(f"Equipped: {first_item}")</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>List Operations:</h4>
                        <pre><code>weapons = ["Sword", "Bow"]

# Add items
weapons.append("Axe")  # Add to end
weapons.insert(0, "Dagger")  # Add at position

# Remove items
weapons.remove("Bow")  # Remove by value
last_weapon = weapons.pop()  # Remove and return last

# Check if item exists
has_sword = "Sword" in weapons  # True

# List length
weapon_count = len(weapons)</code></pre>
                    </div>
                    
                    <div class="tip-box">
                        <h4>🎮 Gaming Example:</h4>
                        <pre><code># High scores leaderboard
scores = [9999, 8500, 7200, 6800, 5500]

# Add new score
new_score = 8000
scores.append(new_score)
scores.sort(reverse=True)  # Highest first
top_3 = scores[:3]  # Get top 3

print(f"Top Score: {scores[0]}")</code></pre>
                    </div>
                `,
                xp: 30
            },
            {
                title: 'Dictionaries - Character Stats',
                content: `
                    <h3>🗂️ Dictionaries: Key-Value Power</h3>
                    <p>Dictionaries are perfect for storing character stats and attributes!</p>
                    
                    <div class="code-example">
                        <h4>Creating Dictionaries:</h4>
                        <pre><code># Character stats
player = {
    "name": "DragonSlayer",
    "level": 25,
    "health": 100,
    "mana": 80,
    "class": "Warrior"
}

# Accessing values
player_name = player["name"]
player_level = player["level"]

print(f"{player_name} - Level {player_level}")</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>Dictionary Operations:</h4>
                        <pre><code>stats = {"strength": 50, "agility": 30}

# Add/Update
stats["intelligence"] = 40
stats["strength"] = 55  # Update existing

# Remove
del stats["agility"]

# Check if key exists
has_mana = "mana" in stats

# Get all keys/values
all_stats = stats.keys()
all_values = stats.values()</code></pre>
                    </div>
                    
                    <div class="challenge-box">
                        <h4>⚔️ RPG Character System:</h4>
                        <pre><code>character = {
    "name": "Aragorn",
    "class": "Ranger",
    "level": 10,
    "stats": {
        "hp": 150,
        "mp": 80,
        "attack": 45,
        "defense": 30
    },
    "inventory": ["Sword", "Bow", "Potion"]
}

# Level up!
character["level"] += 1
character["stats"]["hp"] += 10

print(f"{character['name']} reached level {character['level']}!")</code></pre>
                    </div>
                `,
                xp: 30
            }
        ]
    },
    operators: {
        title: 'Operators & Expressions',
        icon: '⚔️',
        lessons: [
            {
                title: 'Arithmetic Operators',
                content: `
                    <h3>➕ Math Operations: Calculate Everything</h3>
                    <p>Master the basic math operations to calculate damage, scores, and more!</p>
                    
                    <div class="code-example">
                        <h4>Basic Operators:</h4>
                        <pre><code># Addition
total_score = 100 + 50  # 150

# Subtraction
remaining_health = 100 - 25  # 75

# Multiplication
double_damage = 50 * 2  # 100

# Division
half_price = 100 / 2  # 50.0 (always float)

# Floor Division (no decimals)
items_per_player = 10 // 3  # 3

# Modulus (remainder)
leftover = 10 % 3  # 1

# Exponentiation (power)
damage_squared = 10 ** 2  # 100</code></pre>
                    </div>
                    
                    <div class="info-box">
                        <h4>🎮 Gaming Calculations:</h4>
                        <pre><code># Critical hit damage
base_damage = 50
crit_multiplier = 1.5
crit_damage = base_damage * crit_multiplier  # 75.0

# Experience to next level
current_xp = 850
xp_per_level = 1000
levels_gained = current_xp // xp_per_level  # 0
xp_remaining = current_xp % xp_per_level  # 850</code></pre>
                    </div>
                `,
                xp: 20
            },
            {
                title: 'Comparison Operators',
                content: `
                    <h3>⚖️ Comparisons: Make Decisions</h3>
                    <p>Compare values to make smart decisions in your code!</p>
                    
                    <div class="code-example">
                        <h4>Comparison Operators:</h4>
                        <pre><code># Equal to
is_max_level = (level == 100)  # True or False

# Not equal to
is_alive = (health != 0)  # True if health > 0

# Greater than
can_enter = (level > 10)  # True if level is 11+

# Less than
needs_healing = (health < 30)  # True if health below 30

# Greater than or equal
is_veteran = (level >= 50)  # True if level 50+

# Less than or equal
is_beginner = (level <= 10)  # True if level 10 or less</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>Real Examples:</h4>
                        <pre><code>player_health = 25
player_level = 15
boss_level = 20

# Check conditions
is_low_health = player_health < 30  # True
can_fight_boss = player_level >= boss_level  # False
is_critical = player_health <= 10  # False

print(f"Low health? {is_low_health}")
print(f"Ready for boss? {can_fight_boss}")</code></pre>
                    </div>
                `,
                xp: 20
            },
            {
                title: 'Logical Operators',
                content: `
                    <h3>🧠 Logic: Combine Conditions</h3>
                    <p>Use AND, OR, and NOT to create complex decision-making!</p>
                    
                    <div class="code-example">
                        <h4>Logical Operators:</h4>
                        <pre><code># AND - Both must be True
can_enter_dungeon = (level >= 10) and (has_key == True)

# OR - At least one must be True
can_heal = (has_potion == True) or (near_fountain == True)

# NOT - Reverses the condition
is_not_ready = not (level >= 20)

# Complex combinations
can_fight = (health > 50) and (mana > 30) and not (is_stunned)</code></pre>
                    </div>
                    
                    <div class="info-box">
                        <h4>🎮 Game Logic Examples:</h4>
                        <pre><code># Check if player can level up
current_xp = 1500
required_xp = 1000
max_level = 100
current_level = 45

can_level_up = (current_xp >= required_xp) and (current_level < max_level)

# Check if player wins
player_score = 100
opponent_score = 85
time_remaining = 0

player_wins = (player_score > opponent_score) or (time_remaining == 0 and player_score >= opponent_score)</code></pre>
                    </div>
                    
                    <div class="challenge-box">
                        <h4>⚔️ Boss Fight Logic:</h4>
                        <pre><code>player_health = 80
player_attack = 50
boss_health = 200
has_special_weapon = True

# Can defeat boss?
can_win = (player_health > 50) and (player_attack >= 40) and (has_special_weapon or player_attack > 60)

print(f"Can defeat boss: {can_win}")</code></pre>
                    </div>
                `,
                xp: 25
            }
        ]
    },
    control: {
        title: 'Control Structures',
        icon: '🎮',
        lessons: [
            {
                title: 'If Statements - Decision Making',
                content: `
                    <h3>🔀 If Statements: Choose Your Path</h3>
                    <p>Make your code smart by adding decision-making logic!</p>
                    
                    <div class="code-example">
                        <h4>Basic If Statement:</h4>
                        <pre><code>health = 25

if health < 30:
    print("⚠️ Warning: Low health!")
    print("Find a health potion!")

# Only runs if condition is True</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>If-Else:</h4>
                        <pre><code>score = 85

if score >= 50:
    print("🎉 Victory! Quest completed!")
else:
    print("💀 Defeat! Try again!")

# One or the other will run</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>If-Elif-Else (Multiple Conditions):</h4>
                        <pre><code>level = 25

if level >= 50:
    rank = "⭐ Master"
elif level >= 30:
    rank = "🥇 Expert"
elif level >= 15:
    rank = "🥈 Advanced"
elif level >= 5:
    rank = "🥉 Intermediate"
else:
    rank = "🌱 Beginner"

print(f"Your rank: {rank}")</code></pre>
                    </div>
                    
                    <div class="challenge-box">
                        <h4>⚔️ Combat System:</h4>
                        <pre><code>player_health = 100
enemy_health = 50
player_attack = 30

if player_attack >= enemy_health:
    print("💥 One-hit KO!")
    enemy_health = 0
elif player_attack >= enemy_health / 2:
    print("⚔️ Critical damage!")
    enemy_health -= player_attack
else:
    print("🗡️ Normal attack")
    enemy_health -= player_attack

print(f"Enemy health: {enemy_health}")</code></pre>
                    </div>
                `,
                xp: 30
            },
            {
                title: 'For Loops - Repeat Actions',
                content: `
                    <h3>🔁 For Loops: Power of Repetition</h3>
                    <p>Automate repetitive tasks like a pro!</p>
                    
                    <div class="code-example">
                        <h4>Basic For Loop:</h4>
                        <pre><code># Loop through a range
for i in range(5):
    print(f"Attack {i + 1}!")

# Output:
# Attack 1!
# Attack 2!
# Attack 3!
# Attack 4!
# Attack 5!</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>Loop Through Lists:</h4>
                        <pre><code>inventory = ["Sword", "Shield", "Potion", "Map"]

for item in inventory:
    print(f"📦 {item}")

# Loop with index
for index, item in enumerate(inventory):
    print(f"{index + 1}. {item}")</code></pre>
                    </div>
                    
                    <div class="info-box">
                        <h4>🎮 Gaming Examples:</h4>
                        <pre><code># Deal damage to multiple enemies
enemies = ["Goblin", "Orc", "Troll"]
damage = 25

for enemy in enemies:
    print(f"⚔️ Attacked {enemy} for {damage} damage!")

# Level up rewards
for level in range(1, 6):
    reward = level * 100
    print(f"Level {level}: +{reward} gold")</code></pre>
                    </div>
                    
                    <div class="challenge-box">
                        <h4>⚔️ XP Calculator:</h4>
                        <pre><code>quests_completed = ["Dragon Slayer", "Rescue Mission", "Treasure Hunt"]
xp_per_quest = 500
total_xp = 0

for quest in quests_completed:
    total_xp += xp_per_quest
    print(f"✅ {quest}: +{xp_per_quest} XP")

print(f"\\n🏆 Total XP earned: {total_xp}")</code></pre>
                    </div>
                `,
                xp: 35
            },
            {
                title: 'While Loops - Conditional Repetition',
                content: `
                    <h3>♾️ While Loops: Loop Until Condition</h3>
                    <p>Keep looping as long as a condition is true!</p>
                    
                    <div class="code-example">
                        <h4>Basic While Loop:</h4>
                        <pre><code>health = 100

while health > 0:
    print(f"Still fighting! Health: {health}")
    health -= 20

print("💀 Defeated!")</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>Game Loop Example:</h4>
                        <pre><code>boss_health = 100
player_damage = 15
turn = 1

while boss_health > 0:
    print(f"\\nTurn {turn}")
    boss_health -= player_damage
    print(f"⚔️ Dealt {player_damage} damage!")
    print(f"Boss health: {max(0, boss_health)}")
    turn += 1

print("\\n🎉 Boss defeated!")</code></pre>
                    </div>
                    
                    <div class="info-box">
                        <h4>⚠️ Infinite Loop Warning:</h4>
                        <pre><code># BAD - Infinite loop!
# while True:
#     print("This never stops!")

# GOOD - Has exit condition
attempts = 0
max_attempts = 3

while attempts < max_attempts:
    print(f"Attempt {attempts + 1}")
    attempts += 1</code></pre>
                    </div>
                    
                    <div class="challenge-box">
                        <h4>⚔️ Level Up System:</h4>
                        <pre><code>xp = 0
level = 1
xp_per_level = 100

while level < 10:
    xp += 150  # Gain XP
    
    if xp >= xp_per_level:
        level += 1
        xp -= xp_per_level
        print(f"🎉 Level Up! Now level {level}")
    
print(f"\\n🏆 Max level reached!")</code></pre>
                    </div>
                `,
                xp: 35
            }
        ]
    },
    advanced: {
        title: 'Advanced Concepts',
        icon: '👑',
        lessons: [
            {
                title: 'Functions - Reusable Code',
                content: `
                    <h3>🎯 Functions: Your Special Abilities</h3>
                    <p>Create reusable code blocks - like special moves in a game!</p>
                    
                    <div class="code-example">
                        <h4>Basic Function:</h4>
                        <pre><code>def greet_player():
    print("Welcome, Champion!")
    print("Ready for battle?")

# Call the function
greet_player()</code></pre>
                    </div>
                    
                    <div class="code-example">
                        <h4>Functions with Parameters:</h4>
                        <pre><code>def calculate_damage(base_damage, multiplier):
    total_damage = base_damage * multiplier
    return total_damage

# Use the function
normal_hit = calculate_damage(50, 1.0)
critical_hit = calculate_damage(50, 1.5)

print(f"Normal: {normal_hit}")
print(f"Critical: {critical_hit}")</code></pre>
                    </div>
                    
                    <div class="info-box">
                        <h4>🎮 Gaming Functions:</h4>
                        <pre><code>def level_up(current_level, xp_gained):
    """Level up system with XP calculation"""
    new_level = current_level
    remaining_xp = xp_gained
    xp_needed = 100
    
    while remaining_xp >= xp_needed:
        new_level += 1
        remaining_xp -= xp_needed
        xp_needed = int(xp_needed * 1.5)
        print(f"🎉 Level {new_level} reached!")
    
    return new_level, remaining_xp

# Use it
player_level, leftover_xp = level_up(5, 350)
print(f"Final level: {player_level}, XP: {leftover_xp}")</code></pre>
                    </div>
                `,
                xp: 50
            },
            {
                title: 'Classes - Create Objects',
                content: `
                    <h3>🏗️ Classes: Build Your Own Types</h3>
                    <p>Create custom objects like characters, weapons, and more!</p>
                    
                    <div class="code-example">
                        <h4>Basic Class:</h4>
                        <pre><code>class Player:
    def __init__(self, name, health=100):
        self.name = name
        self.health = health
        self.level = 1
    
    def take_damage(self, amount):
        self.health -= amount
        print(f"{self.name} took {amount} damage!")
        print(f"Health: {self.health}")
    
    def heal(self, amount):
        self.health += amount
        print(f"{self.name} healed {amount} HP!")

# Create player
hero = Player("DragonSlayer")
hero.take_damage(30)
hero.heal(20)</code></pre>
                    </div>
                    
                    <div class="challenge-box">
                        <h4>⚔️ Complete RPG Character:</h4>
                        <pre><code>class Character:
    def __init__(self, name, char_class):
        self.name = name
        self.char_class = char_class
        self.level = 1
        self.health = 100
        self.mana = 50
        self.inventory = []
    
    def add_item(self, item):
        self.inventory.append(item)
        print(f"📦 {item} added to inventory!")
    
    def display_stats(self):
        print(f"\\n{'='*30}")
        print(f"⚔️  {self.name} - Level {self.level}")
        print(f"🛡️  Class: {self.char_class}")
        print(f"❤️  Health: {self.health}")
        print(f"💙 Mana: {self.mana}")
        print(f"🎒 Items: {len(self.inventory)}")
        print(f"{'='*30}")

# Create and use
warrior = Character("Aragorn", "Warrior")
warrior.add_item("Legendary Sword")
warrior.display_stats()</code></pre>
                    </div>
                `,
                xp: 60
            }
        ]
    }
};

function startModule(moduleName) {
    const module = moduleContent[moduleName];
    if (!module) return;

    const modal = document.getElementById('module-modal');
    const modalBody = document.getElementById('modal-body');

    let lessonsHTML = `
        <div class="module-lesson-container">
            <div class="lesson-header">
                <h2>${module.icon} ${module.title}</h2>
            </div>
    `;

    module.lessons.forEach((lesson, index) => {
        lessonsHTML += `
            <div class="lesson-card">
                <div class="lesson-number">Lesson ${index + 1}</div>
                <h3>${lesson.title}</h3>
                <div class="lesson-content">
                    ${lesson.content}
                </div>
                <button class="btn btn-primary" onclick="completeLesson('${moduleName}', ${index}, ${lesson.xp})">
                    <span>Complete Lesson</span>
                    <span class="btn-icon">+${lesson.xp} XP</span>
                </button>
            </div>
        `;
    });

    lessonsHTML += `</div>`;

    modalBody.innerHTML = lessonsHTML;
    modal.classList.add('active');
}

function completeLesson(moduleName, lessonIndex, xp) {
    addXP(xp);
    showNotification(`Lesson completed! +${xp} XP`, 'success');
}

function closeModal() {
    const modal = document.getElementById('module-modal');
    modal.classList.remove('active');
}

// ===================================
// CODE PLAYGROUND
// ===================================
function runCode() {
    const editor = document.getElementById('code-editor');
    const output = document.getElementById('code-output');
    const code = editor.textContent;

    output.innerHTML = '<div class="output-running">⚡ Running code...</div>';

    setTimeout(() => {
        try {
            // Simulate Python execution (in real app, use backend)
            let result = simulatePythonExecution(code);
            output.innerHTML = `<div class="output-success">${result}</div>`;
            addXP(5);
        } catch (error) {
            output.innerHTML = `<div class="output-error">❌ Error: ${error.message}</div>`;
        }
    }, 500);
}

function simulatePythonExecution(code) {
    // Simple simulation - in production, use a backend Python interpreter
    const lines = code.split('\n');
    let output = '';

    lines.forEach(line => {
        if (line.trim().startsWith('print(')) {
            const match = line.match(/print\((.*)\)/);
            if (match) {
                let content = match[1].replace(/['"]/g, '');
                output += content + '\n';
            }
        }
    });

    return output || '✅ Code executed successfully!\n(Note: This is a simulation. For full Python execution, use a backend server.)';
}

function clearEditor() {
    document.getElementById('code-editor').textContent = '# Write your Python code here\n\n';
}

function clearOutput() {
    document.getElementById('code-output').innerHTML = `
        <div class="output-placeholder">
            <span class="placeholder-icon">💻</span>
            <p>Run your code to see the output here</p>
        </div>
    `;
}

function loadExample() {
    const examples = [
        '# Example: Hello World\nprint("Hello, Python Quest!")\nprint("Let\'s code!")',
        '# Example: Variables\nname = "Champion"\nscore = 100\nprint(f"{name} scored {score} points!")',
        '# Example: Loop\nfor i in range(5):\n    print(f"Level {i + 1} unlocked!")'
    ];

    const randomExample = examples[Math.floor(Math.random() * examples.length)];
    document.getElementById('code-editor').textContent = randomExample;
}

function loadChallenge(challengeId) {
    const challenges = {
        1: '# Challenge: Hello World Champion\n# Print "I am a Python champion!" to the console\n\n',
        2: '# Challenge: Calculator Pro\n# Create a function that adds two numbers\n\ndef add_numbers(a, b):\n    # Your code here\n    pass\n\nresult = add_numbers(5, 3)\nprint(result)',
        3: '# Challenge: Loop Master\n# Print all even numbers from 1 to 20\n\n'
    };

    document.getElementById('code-editor').textContent = challenges[challengeId];
    document.getElementById('playground').scrollIntoView({ behavior: 'smooth' });
}

// ===================================
// NOTIFICATIONS
// ===================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ===================================
// LOCAL STORAGE
// ===================================
function saveGameState() {
    localStorage.setItem('pythonQuestState', JSON.stringify(gameState));
}

function loadGameState() {
    const saved = localStorage.getItem('pythonQuestState');
    if (saved) {
        const loaded = JSON.parse(saved);
        Object.assign(gameState, loaded);
        updateXPDisplay();
    }
}

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    loadGameState();
    updateXPDisplay();

    // Add CSS for notifications
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--bg-card);
            border: 1px solid var(--primary-color);
            padding: 1rem 1.5rem;
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-glow);
            z-index: 3000;
            animation: slideInRight 0.3s ease;
        }
        
        .notification-success {
            border-color: var(--accent-green);
            box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
        }
        
        .level-up-notification {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--bg-card);
            border: 2px solid var(--accent-green);
            padding: 2rem;
            border-radius: var(--radius-lg);
            box-shadow: 0 0 40px rgba(0, 255, 136, 0.5);
            z-index: 3000;
            animation: scaleIn 0.5s ease;
            text-align: center;
        }
        
        .notification-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .output-success {
            color: var(--accent-green);
        }
        
        .output-error {
            color: #ff4444;
        }
        
        .output-running {
            color: var(--accent-color);
        }
        
        @keyframes scaleIn {
            from {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }
        
        @keyframes slideOut {
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
        
        .lesson-card {
            background: var(--bg-secondary);
            border: 1px solid rgba(0, 240, 255, 0.1);
            border-radius: var(--radius-md);
            padding: var(--spacing-lg);
            margin-bottom: var(--spacing-lg);
        }
        
        .lesson-number {
            display: inline-block;
            background: var(--gradient-primary);
            padding: 0.3rem 0.8rem;
            border-radius: var(--radius-sm);
            font-size: 0.85rem;
            font-weight: 700;
            margin-bottom: var(--spacing-sm);
        }
        
        .lesson-content {
            margin: var(--spacing-md) 0;
            line-height: 1.8;
        }
        
        .info-box, .tip-box, .challenge-box, .step-box {
            background: rgba(0, 240, 255, 0.05);
            border-left: 3px solid var(--primary-color);
            padding: var(--spacing-md);
            margin: var(--spacing-md) 0;
            border-radius: var(--radius-sm);
        }
        
        .tip-box {
            border-left-color: var(--accent-color);
            background: rgba(255, 255, 0, 0.05);
        }
        
        .challenge-box {
            border-left-color: var(--secondary-color);
            background: rgba(255, 0, 255, 0.05);
        }
        
        .code-example {
            background: var(--bg-primary);
            border: 1px solid rgba(0, 240, 255, 0.2);
            border-radius: var(--radius-sm);
            padding: var(--spacing-md);
            margin: var(--spacing-md) 0;
        }
        
        .code-example pre {
            margin: 0.5rem 0 0 0;
            overflow-x: auto;
        }
        
        .code-example code {
            font-family: 'Courier New', monospace;
            font-size: 0.9rem;
            line-height: 1.6;
        }
    `;
    document.head.appendChild(style);
});

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('module-modal');
    if (e.target === modal) {
        closeModal();
    }
});
