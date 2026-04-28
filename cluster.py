import pandas as pd
from sklearn.cluster import KMeans

# correct path
df = pd.read_csv("../data/accidents.csv")

X = df[['Longitude', 'Latitude']].dropna()

kmeans = KMeans(n_clusters=5)
df = X.copy()
df['cluster'] = kmeans.fit_predict(X)

df.to_json("clusters.json", orient="records")

print("Clustering done ✅")