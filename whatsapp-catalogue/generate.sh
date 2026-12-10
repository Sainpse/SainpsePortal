#!/bin/bash
# Generates 1024x1024 WhatsApp Business catalogue images for Sainpse Emergence.
set -u
OUT="/c/Users/marcu/Documents/Workspace/SainpsePortal/whatsapp-catalogue"
mkdir -p "$OUT"

F_BLACK='fonts/seguibl.ttf'
F_BOLD='fonts/segoeuib.ttf'
F_MONO='fonts/consolab.ttf'

TEAL='0x13D9D1'
AMBER='0xE4BB56'

render() {
  local file="$1" eyebrow="$2" category="$3" line1="$4" line2="$5" \
        desc1="$6" desc2="$7" price="$8" unit="$9" was="${10}"

  ffmpeg -y -loglevel error \
    -f lavfi -i "gradients=s=1024x1024:c0=0x0C1B19:c1=0x070D0D:c2=0x112623:x0=120:y0=0:x1=1024:y1=1024:seed=7" \
    -frames:v 1 -update 1 -filter_complex "\
drawbox=x=0:y=0:w=1024:h=8:color=${TEAL}:t=fill,\
drawbox=x=84:y=612:w=856:h=252:color=${TEAL}@0.10:t=fill,\
drawbox=x=84:y=612:w=856:h=252:color=${TEAL}@0.45:t=2,\
drawtext=fontfile=${F_MONO}:text='${eyebrow}':fontcolor=${TEAL}:fontsize=34:x=84:y=96,\
drawtext=fontfile=${F_BOLD}:text='${category}':fontcolor=white@0.55:fontsize=34:x=84:y=176,\
drawtext=fontfile=${F_BLACK}:text='${line1}':fontcolor=white:fontsize=86:x=84:y=244,\
drawtext=fontfile=${F_BLACK}:text='${line2}':fontcolor=white:fontsize=86:x=84:y=348,\
drawtext=fontfile=${F_BOLD}:text='${desc1}':fontcolor=white@0.62:fontsize=32:x=84:y=468,\
drawtext=fontfile=${F_BOLD}:text='${desc2}':fontcolor=white@0.62:fontsize=32:x=84:y=516,\
drawtext=fontfile=${F_BLACK}:text='${price}':fontcolor=${AMBER}:fontsize=92:x=112:y=684,\
drawtext=fontfile=${F_BOLD}:text='${unit}':fontcolor=white@0.75:fontsize=30:x=116:y=800,\
drawtext=fontfile=${F_BOLD}:text='${was}':fontcolor=white@0.45:fontsize=36:x=84:y=936,\
drawtext=fontfile=${F_BOLD}:text='github.com/Sainpse':fontcolor=white@0.30:fontsize=26:x=700:y=944" \
    "$OUT/$file"
}

render "01-mvp-development-sprint.png" "SAINPSE EMERGENCE" "DEVELOPMENT" \
  "MVP Development" "Sprint" \
  "A working product in four weeks - designed," "built and deployed by a senior squad." \
  "R14,450" "from - 4-week sprint MVP" "Was R144,500 - AADD -90%"

render "02-architecture-blueprint.png" "SAINPSE EMERGENCE" "CONSULTING" \
  "Architecture" "Blueprint" \
  "Technology strategy and a fixed-scope build" "plan before a single line of code." \
  "R7,600" "from - 2-week architecture blueprint" "Was R76,000 - AADD -90%"

render "03-data-science-pipeline.png" "SAINPSE EMERGENCE" "DATA SCIENCE" \
  "Data Science" "+ BI Pipeline" \
  "Dashboards and predictive pipelines that turn" "raw business data into decisions." \
  "R4,250" "from - BI + predictive pipeline" "Was R42,500 - AADD -90%"

render "04-data-analysis-plan.png" "SAINPSE EMERGENCE" "DATA PLAN" \
  "Data Analysis" "Plan" \
  "Cleaning, statistics, standard visualizations" "and a monthly insights report." \
  "R175 / mo" "billed monthly - 5 hrs consultation" "Was R1,750 / mo - AADD -90%"

render "05-advanced-analytics-plan.png" "SAINPSE EMERGENCE" "DATA PLAN - POPULAR" \
  "Advanced" "Analytics Plan" \
  "Predictive modeling, machine learning and" "interactive dashboards. 15 hrs consultation." \
  "R425 / mo" "billed monthly - annual R4,080" "Was R4,250 / mo - AADD -90%"

render "06-enterprise-analytics-plan.png" "SAINPSE EMERGENCE" "DATA PLAN - ENTERPRISE" \
  "Enterprise" "Analytics Plan" \
  "Custom ML models, big-data infrastructure" "and a dedicated data science team." \
  "R1,250 / mo" "billed monthly - annual R12,000" "Was R12,500 / mo - AADD -90%"

render "07-custom-ai-assistant.png" "SAINPSE EMERGENCE" "ADD-ON" \
  "Custom AI" "Assistant" \
  "AI assistant securely connected to your" "company documents and workflows." \
  "R2,750" "once-off setup" "Was R27,500 - AADD -90%"

render "08-popia-security-review.png" "SAINPSE EMERGENCE" "ADD-ON" \
  "POPIA Security" "Review" \
  "Privacy review, security testing, encryption" "checks and compliance documentation." \
  "R3,000" "once-off" "Was R30,000 - AADD -90%"

render "09-cloud-hosting-setup.png" "SAINPSE EMERGENCE" "ADD-ON" \
  "Cloud Hosting" "+ Updates Setup" \
  "Cloud server setup, automated backups and" "smooth one-click updates." \
  "R2,250" "once-off setup" "Was R22,500 - AADD -90%"

render "10-monitoring-support.png" "SAINPSE EMERGENCE" "ADD-ON - MONTHLY" \
  "24/7 Monitoring" "+ Priority Support" \
  "Round-the-clock health monitoring, instant" "issue alerts and a priority support SLA." \
  "R1,750 / mo" "billed monthly" "Was R17,500 / mo - AADD -90%"

echo "done"
ls -la "$OUT"
