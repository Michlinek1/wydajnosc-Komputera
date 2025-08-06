import csv
import pandas as pd
cpu = 0
ram = 0
dyskC = 0
dyskD = 0
with open('stats.csv', newline='') as csvfile:
    spamreader = csv.reader(csvfile, delimiter=',')
    next(spamreader)
    for row in spamreader:
        print(','.join(row))
        if row[0] == 'CPU':
            cpu += float(row[1])
        elif row[0] == 'RAM':
            ram += float(row[1])
        elif row[0] == 'DYSKC':
            dyskC += float(row[1])
        elif row[0] == 'DYSKD':
            dyskD += float(row[1])

df = pd.read_csv('stats.csv')
total_usage = df['%'].sum()
print("Total Usage:", total_usage)
print("Average Usage:", df['%'].mean())

   
print(cpu,ram,dyskC,dyskD)