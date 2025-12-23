# Termux Tutorial 1: The Ultimate Beginner's Guide (Extended Edition)

> Transform your Android device into a powerful Linux development machine

---

## Part 1: Introduction & Installation

### What is Termux?

Termux is a powerful terminal emulator for Android that provides a full Linux environment without needing root access. It's not just a simple SSH client—it's a complete ecosystem that transforms your smartphone into a pocket-sized development machine, pentesting toolkit, or remote server administration station.

### Key Features

- **No root required** - Works on unrooted devices
- **APT package manager** - Like Debian/Ubuntu
- **Access to thousands of packages** - Python, Node.js, Git, Vim, Neovim, PHP, Ruby, Go, Rust, databases (PostgreSQL, MySQL), and even full desktop environments
- **Native Android integration** - Access storage, camera, GPS, and sensors
- **Customizable** - Zsh, Oh My Zsh, TMUX, and full dotfile support
- **Community-driven** - Active development and extensive Wiki

---

### Installation Steps

#### 1. Download from F-Droid (RECOMMENDED)

- Uninstall any Google Play Store version first
- Install F-Droid from [f-droid.org](https://f-droid.org)
- Search for "Termux" and install
- **Why F-Droid?** Gets updates faster, no Google Play restrictions

#### 2. First Launch

```bash
# When you first open Termux, you'll see a black screen with a prompt:
~ $

# This is your home directory. Let's initialize:
termux-setup-storage
```

- This command creates a `~/storage` symlink to your Android's shared storage
- Grant the permission when prompted

#### 3. Critical Initial Updates

```bash
pkg update && pkg upgrade -y
```

> **Important:** NEVER use `apt` directly—always use `pkg` (it's a wrapper that handles repositories properly)

---

## Part 2: Understanding the Environment

### Directory Structure

```bash
# Your Termux home directory (isolated from Android)
~ $ pwd
/data/data/com.termux/files/home

# Important directories:
~ $ ls -la
# .termux/          # Configuration folder
# storage/          # Symlink to /sdcard (your phone's storage)
# .bash_history     # Command history
# .local/           # User-installed programs

# System root (not real root, but simulated)
~ $ ls /
# bin -> /data/data/com.termux/files/usr/bin
# etc -> /data/data/com.termux/files/usr/etc
# usr/              # Where all packages live
# data/             # Android data directories
```

### Storage Access Explained

```bash
# After running termux-setup-storage, you get these symlinks:
~/storage $ ls -l
# dcim -> /storage/emulated/0/DCIM          (Camera photos)
# downloads -> /storage/emulated/0/Download
# pictures -> /storage/emulated/0/Pictures
# shared -> /storage/emulated/0             # Main storage root

# Example: Move a photo to Termux home
cp ~/storage/dcim/Camera/photo.jpg ~/
```

---

## Part 3: Essential Commands & Package Management

### The PKG Command Bible

```bash
# Update package lists (like apt update)
pkg update

# Upgrade installed packages
pkg upgrade

# Search for packages
pkg search python
pkg search "text editor"

# Install packages
pkg install python -y
pkg install git nodejs neovim -y

# Remove packages
pkg remove package_name

# Get package info
pkg show python

# Clean cache
pkg clean
```

### Must-Have Packages for Beginners

```bash
# Install this starter pack:
pkg install -y \
  git \
  python \
  python-pip \
  nodejs \
  neovim \
  htop \
  tree \
  wget \
  curl \
  zip \
  unzip \
  openssh \
  tmux \
  zsh \
  clang \
  make \
  cmake
```

### Core Linux Commands Practice

```bash
# Navigation
cd ~/storage/downloads
ls -lah
pwd

# File operations
touch myfile.txt
mkdir -p projects/python
cp myfile.txt projects/
mv myfile.txt renamed.txt
rm renamed.txt
rmdir projects/python

# Viewing files
cat myfile.txt
less large_file.log
head -n 20 config.txt
tail -f app.log

# Permissions
chmod +x script.sh
chmod 755 program

# Disk usage
du -sh *
df -h

# Process management
ps aux
kill -9 PID
pkill python
```

---

## Part 4: Shell Customization & Power User Setup

### Upgrade from Bash to Zsh

```bash
# Install Zsh and Oh My Zsh
pkg install zsh -y
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"

# Install Powerlevel10k theme
git clone --depth=1 https://github.com/romkatv/powerlevel10k.git \
  $ZSH_CUSTOM/themes/powerlevel10k

# Edit ~/.zshrc
nano ~/.zshrc
# Change ZSH_THEME="powerlevel10k/powerlevel10k"

# Install plugins
git clone https://github.com/zsh-users/zsh-syntax-highlighting.git \
  $ZSH_CUSTOM/plugins/zsh-syntax-highlighting
git clone https://github.com/zsh-users/zsh-autosuggestions \
  $ZSH_CUSTOM/plugins/zsh-autosuggestions

# In ~/.zshrc, find plugins=(git) and change to:
plugins=(git python pip nodejs npm zsh-syntax-highlighting zsh-autosuggestions)

# Apply changes
source ~/.zshrc
```

### TMUX for Multitasking

```bash
# Install and configure TMUX
pkg install tmux -y

# Basic commands:
tmux new -s session_name    # Create new session
tmux ls                     # List sessions
tmux attach -t 0            # Attach to session
tmux kill-session -t 0      # Kill session

# Inside TMUX:
Ctrl+b then c               # New window
Ctrl+b then n               # Next window
Ctrl+b then p               # Previous window
Ctrl+b then %               # Split vertically
Ctrl+b then "               # Split horizontally
Ctrl+b then arrow keys      # Navigate panes
Ctrl+b then d               # Detach session
```

---

## Part 5: Programming Environment Setup

### Python Development

```bash
# Python is pre-configured but let's optimize:
pkg install python python-pip python-numpy -y

# Upgrade pip
pip install --upgrade pip

# Install virtualenv wrapper
pip install virtualenv virtualenvwrapper

# Setup in ~/.zshrc or ~/.bashrc
echo 'export WORKON_HOME=$HOME/.virtualenvs' >> ~/.zshrc
echo 'source $PREFIX/bin/virtualenvwrapper.sh' >> ~/.zshrc
source ~/.zshrc

# Create and use a virtual environment
mkvirtualenv myproject
workon myproject
pip install requests flask django

# Jupyter Notebook on phone
pip install jupyter
jupyter notebook --ip=0.0.0.0 --port=8888
# Open browser to http://localhost:8888
```

### Node.js & Web Development

```bash
# Install Node.js and npm
pkg install nodejs -y

# Verify installation
node --version
npm --version

# Install global tools
npm install -g \
  @angular/cli \
  create-react-app \
  vite \
  vercel \
  pm2

# Create a React app
npx create-react-app mobile-app
cd mobile-app
npm start
# Will show you the local address to access
```

### C/C++ Development

```bash
# Install compiler toolchain
pkg install clang make cmake -y

# Write a simple program
cat > hello.c <<'EOF'
#include <stdio.h>
int main() {
    printf("Hello from Termux!\n");
    return 0;
}
EOF

# Compile and run
clang hello.c -o hello
./hello
```

---

## Part 6: Networking & Remote Access

### SSH Server (Access Termux from PC)

```bash
# Start SSH server
sshd

# Check if running
pgrep sshd

# Get your username
whoami
# Output: u0_a123 (example)

# Set a password
passwd

# Find your phone's IP
ifconfig

# From your PC, connect:
# ssh u0_a123@PHONE_IP -p 8022
```

### SSH Client (Access remote servers)

```bash
# Simple connection
ssh user@remote-server.com -p 22

# With key authentication
ssh-keygen -t ed25519 -C "termux"
ssh-copy-id user@remote-server.com

# Config file for easy access
nano ~/.ssh/config
# Add:
# Host myserver
#     HostName 192.168.1.100
#     User admin
#     Port 2222
#     IdentityFile ~/.ssh/id_ed25519

# Now just type: ssh myserver
```

### Port Forwarding & Tunnels

```bash
# Local port forwarding
ssh -L 8080:localhost:80 user@server

# Reverse tunnel (expose Termux port to server)
ssh -R 8080:localhost:3000 user@server
```

---

## Part 7: Advanced Features & Automation

### Termux API Integration

```bash
# Install Termux:API app from F-Droid
pkg install termux-api -y

# Examples:
termux-battery-status
termux-camera-photo -c 0 photo.jpg
termux-clipboard-set "Hello from Termux"
termux-location
termux-notification --title "Alert" --content "Task completed!"
termux-vibrate -d 500
termux-tts-speak "Welcome to Termux"
termux-wifi-connectioninfo
```

### Background Tasks with Termux Services

```bash
# Install termux-services
pkg install termux-services -y

# Enable a service to start on boot
sv-enable sshd
sv up sshd

# Check service status
sv status sshd

# List all available services
ls -l $PREFIX/var/service/
```

### Cron Jobs (Scheduling)

```bash
# Install cronie
pkg install cronie -y

# Start cron daemon
crond

# Edit crontab
crontab -e

# Example: Run backup every day at 2 AM
0 2 * * * ~/scripts/backup.sh

# View cron jobs
crontab -l
```

---

## Part 8: Real-World Projects & Use Cases

### Project 1: Personal Web Scraper

```bash
mkdir -p ~/projects/scraper && cd ~/projects/scraper
pkg install python beautifulsoup4 -y

cat > scrape.py <<'EOF'
import requests
from bs4 import BeautifulSoup

url = "https://news.ycombinator.com"
response = requests.get(url)
soup = BeautifulSoup(response.text, 'html.parser')

for title in soup.select('.titleline > a'):
    print(title.text)
EOF

python scrape.py
```

### Project 2: Git Server on Your Phone

```bash
# Initialize bare repo
mkdir -p ~/git/myproject.git && cd ~/git/myproject.git
git init --bare

# From your PC, add remote
# git remote add phone ssh://u0_a123@PHONE_IP:8022/data/data/com.termux/files/home/git/myproject.git

# Push to your phone!
# git push phone master
```

### Project 3: Automated Photo Backup

```bash
# Backup all camera photos to Termux weekly
mkdir -p ~/backups/photos

# Create backup script
cat > ~/scripts/photo_backup.sh <<'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d)
cp -r ~/storage/dcim/Camera/* ~/backups/photos/
cd ~/backups
tar -czf photos_$DATE.tar.gz photos/
termux-notification --title "Backup Complete" --content "Photos backed up to $DATE"
EOF

chmod +x ~/scripts/photo_backup.sh

# Add to crontab
crontab -e
# Add: 0 3 * * 0 ~/scripts/photo_backup.sh  # Every Sunday 3 AM
```

---

## Part 9: Troubleshooting & Pro Tips

### Common Issues & Fixes

#### Problem: "Repository is under maintenance"

```bash
# Change mirror
termux-change-repo
# Select a mirror close to your location
```

#### Problem: Can't access storage

```bash
# Reset storage permission
termux-setup-storage
# If still fails:
am startservice -a com.termux.service_wake_up com.termux/.app.TermuxService
```

#### Problem: Out of storage

```bash
# Clear package cache
pkg clean
# Remove old packages
apt autoremove
```

#### Problem: Battery optimization kills Termux

- Go to Android Settings > Apps > Termux > Battery
- Select "Unrestricted" or "Don't optimize"

### Pro Tips

1. **Use Vol Up + Q for extra keys:** Ctrl, Alt, Tab, arrows
2. **Gesture controls:** Swipe left for drawer, right for sessions
3. **Long press on screen** for copy/paste
4. **Pinch to zoom** terminal text
5. **Create home screen shortcuts for scripts:**

```bash
termux-widget
# Place scripts in ~/.shortcuts/ and they'll appear as widgets
```

---

## Part 10: Looking Ahead - What's Next?

In Tutorial 2, we'll dive into:

- **Penetration Testing Toolkit:** Nmap, Metasploit, SQLmap, Burp Suite
- **Running Full Linux Distributions:** Ubuntu, Arch, Kali via Proot-Distro
- **GUI Applications:** VNC Server + Desktop Environments (XFCE, LXDE)
- **Web Development Server:** Nginx, PHP, MySQL stack
- **Cryptocurrency Mining & Node Hosting** (for educational purposes)
- **IoT Control Center:** Control Raspberry Pi, Arduino from your phone

---

## Homework Assignment

1. Install Termux and run `pkg update`
2. Set up Zsh with Oh My Zsh and Powerlevel10k
3. Create a Python virtual environment and install 3 packages
4. Set up SSH access from your PC to Termux
5. Write a script that uses `termux-api` to send you a notification with battery status
6. Explore `tmux` and create a session with 3 windows

### Success Metrics

- You should be able to run `python`, `git`, `node` commands
- `ssh localhost -p 8022` should work
- `termux-battery-status` should return valid JSON

---

## Final Words

Termux is the ultimate power tool that turns your Android device into a legitimate development and hacking machine. Master it, and you'll have a full Linux terminal in your pocket wherever you go. The possibilities are literally endless—automation, development, security research, education, and even running production services.

Now go forth and conquer the terminal!

---

*This tutorial covers everything from absolute basics to intermediate projects. Stay tuned for Tutorial 2 which will cover advanced security and penetration testing topics.*
