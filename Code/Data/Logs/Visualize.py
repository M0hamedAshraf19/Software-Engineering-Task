import os,base64,json,sys,matplotlib.pyplot as plt
try:
	log = json.loads(base64.b64decode(sys.argv[1]).decode('utf-8'))
	right = 0
	wrong = 0
	for i in log:
		if '🟢' in i:right+=1
		else:wrong+=1

	colors = ['#4CAF50', '#E53935']
	labels = ['Right', 'Wrong']
	fig, ax = plt.subplots()
	wedges, texts, autotexts = ax.pie([right, wrong],labels=labels,autopct='%1.1f%%',startangle=90,colors=colors)
	for text, color in zip(texts, colors):
		text.set_color(color)
		text.set_fontweight('bold')
	ax.axis('equal')
	path = os.path.join(os.getcwd(), 'Visualization.png')
	fig.savefig(path, dpi=150, bbox_inches='tight')
	plt.close(fig)

except Exception as e: print(e)