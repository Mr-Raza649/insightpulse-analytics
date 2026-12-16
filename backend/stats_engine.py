import numpy as np
from scipy import stats 

def calculate_statistics(numbers):
    # 1. Input validation: Check karein ke list mein kam az kam 2 numbers hon
    if not numbers or len(numbers) < 2:
        raise ValueError("Minimum 2 numbers are required")
    # 2. Python list ko NumPy array mein badalna (fast math ke liye)
    arr = np.array(numbers, dtype=float)
    
    # 3. Central Tendency (Mean, Median, Mode)
    
    mean = float(np.mean(arr))
    median = float(np.median(arr))
    
    mode_result = stats.mode(arr, keepdims=True)
    mode = float(mode_result.mode[0])
    mode_count = int(mode_result.count[0])
    
    # 4. Dispersion / Spread (Variance, Standard Deviation)
    # ddof=1 ka matlab hai Sample Variance & Sample SD (real-world data standard)
    
    variance = float(np.var(arr, ddof=1))
    std = float(np.std(arr, ddof=1))
    
    # 5. Quartiles aur IQR (Q3 - Q1)
    q1 = float(np.percentile(arr, 25))
    q3 = float(np.percentile(arr, 75))
    iqr_val = q3 - q1
   
    # 6. Outliers Detection (IQR Rule: Q1 - 1.5*IQR aur Q3 + 1.5*IQR)
    lower_bound = q1 - (1.5 * iqr_val)
    upper_bound = q3 + (1.5 * iqr_val)
    outliers = [float(x) for x in arr if x < lower_bound or x > upper_bound]
    
     # 7. Saara result ek clean dictionary mein return karna (2 decimal places tak round karke)
    return {
        "count": len(numbers),
        "mean": round(mean, 2),
        "median": round(median, 2),
        "mode": round(mode, 2) if mode_count > 1 else None,
        "variance": round(variance, 2),
        "std": round(std, 2),
        "q1": round(q1, 2),
        "q2": round(q3, 2),
        "iqr": round(iqr_val, 2),
        "outliers": outliers
        
    }