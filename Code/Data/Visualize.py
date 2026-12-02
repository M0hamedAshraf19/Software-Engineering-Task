'''
python visualize.py Math.csv.txt 2>&1
python visualize.py He-She.csv.txt 2>&1
'''
import os,sys,numpy,matplotlib.pyplot as plt
from datetime import datetime, timedelta

FileName = sys.argv[1]
sys.stdout.reconfigure(encoding='utf-8')

with open(FileName,"r",encoding="utf-8") as f:FLines = f.readlines()[1:]

DataL = []
for i in FLines:DataL.append(i.rstrip().split(","))

DataD={}
for i in DataL:DataD[i[3]]=[DataD.get(i[3], [0,0])[0]+1, DataD.get(i[3], [0,0])[1]+int(i[2])]

day=datetime.now().date()
day_n = day.weekday()
Week=[]
Week.append(day)
while day_n!=5:
	day -= timedelta(days=1)
	day_n=day.weekday()
	Week.insert(0,day)
while len(Week) < 7:
	day += timedelta(days=1)
	Week.append(day)
FD=Week[0]
LD=Week[6]
WeekD = [d.strftime("%Y-%m-%d") for d in Week]
WeekN = [d.strftime("%a") for d in Week]

DataL=[]
Qs=[]
for i in WeekD:
	if i in DataD:
		DataL.append((DataD[i][1]/DataD[i][0]*100))
		Qs.append(str(DataD[i][0]))
	else:
		DataL.append(0)
		Qs.append("None")

plt.figure(figsize=(9, 6))
ax = plt.gca()
ax.set_facecolor('black')

bars = plt.bar(WeekN, DataL, color='blue')
for bar, q in zip(bars, Qs):plt.text(bar.get_x() + bar.get_width()/2, bar.get_height(), q, ha='center', va='bottom', fontsize=10, color='skyblue', weight='bold')

plt.ylim(0, 100)
plt.yticks(range(0, 101, 5))
plt.ylabel('Score%')
plt.xlabel('Day')
plt.title("Ali's Performance")
plt.grid(axis='y', linestyle='-', alpha=0.7)
plt.tight_layout()
plt.figtext(0.30, 0.00, 'The ', ha='right', va='bottom', fontsize=11, weight='bold', color='black')
plt.figtext(0.40, 0.00, 'light blue ', ha='right', va='bottom', fontsize=11, weight='bold', color='lightblue')
plt.figtext(0.84, 0.00, 'text indicates the number of questions solved', ha='right', va='bottom', fontsize=11, weight='bold', color='black')
#plt.show()

if FileName == "Math.csv.txt":
	plt.savefig(f"Visualizations\\Math\\{FD} {LD}.png")
	print(f"Visualizations\\Math\\{FD} {LD}.png")
elif FileName == "He-She.csv.txt":
	plt.savefig(f"Visualizations\\He-She\\{FD} {LD}.png")
	print(f"Visualizations\\He-She\\{FD} {LD}.png")
os.remove(FileName)