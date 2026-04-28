import pandas as pd

# Load your dataset (make sure file name is correct)
df = pd.read_csv("Accidents0515.csv")

# Keep only needed columns
df = df[['Longitude', 'Latitude']]

# Save clean dataset
df.to_csv("accidents.csv", index=False)

print("Cleaned dataset ready ✅")