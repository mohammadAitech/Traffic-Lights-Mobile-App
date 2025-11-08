import React, { useState, useEffect, useRef } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [light, setLight] = useState('red');
  const [time, setTime] = useState(60); // زمان فعلی
  const intervalRef = useRef(null);     // برای نگهداری تایمر

  // مدت زمان هر چراغ (ثانیه)
  const durations = {
    red: 60,
    yellow: 5,
    green: 30,
  };

  // تغییر خودکار چراغ
  const changeLight = () => {
    if (light === 'red') {
      setLight('green');
      setTime(durations.green);
    } else if (light === 'green') {
      setLight('yellow');
      setTime(durations.yellow);
    } else {
      setLight('red');
      setTime(durations.red);
    }
  };

  // تایمر خودکار
  useEffect(() => {
    // شروع شمارش معکوس
    intervalRef.current = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          changeLight(); // وقتی زمان تمام شد، چراغ بعدی
          return durations[light === 'red' ? 'green' : light === 'green' ? 'yellow' : 'red'];
        }
        return prev - 1;
      });
    }, 1000);

    // پاکسازی تایمر
    return () => clearInterval(intervalRef.current);
  }, [light]); // هر بار که light تغییر کرد، تایمر ریستارت شود

  // دکمه دستی
  const handleNext = () => {
    clearInterval(intervalRef.current); // متوقف کردن تایمر فعلی
    changeLight();
  };

  return (
    <View style={styles.container}>
      {/* نمایش زمان */}
      <Text style={styles.timerText}>{time}s</Text>

      {/* دایره‌های رنگی */}
      <View style={styles.lightsContainer}>
        <View style={[styles.circle, light === 'red' ? styles.redOn : styles.off]} />
        <View style={[styles.circle, light === 'yellow' ? styles.yellowOn : styles.off]} />
        <View style={[styles.circle, light === 'green' ? styles.greenOn : styles.off]} />
      </View>

      {/* نمایش زمان برای هر رنگ */}
      <View style={styles.timeLabels}>
        <Text style={[styles.timeLabel, light === 'red' ? styles.redText : styles.textOff]}>
          {light === 'red' ? time : ''}
        </Text>
        <Text style={[styles.timeLabel, light === 'yellow' ? styles.yellowText : styles.textOff]}>
          {light === 'yellow' ? time : ''}
        </Text>
        <Text style={[styles.timeLabel, light === 'green' ? styles.greenText : styles.textOff]}>
          {light === 'green' ? time : ''}
        </Text>
      </View>

      {/* دکمه بعدی */}
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>بعدی</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2c3e50',
  },
  lightsContainer: {
    marginBottom: 30,
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    margin: 10,
    backgroundColor: '#555',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  redOn: { backgroundColor: '#e74c3c', shadowColor: '#e74c3c' },
  yellowOn: { backgroundColor: '#f1c40f', shadowColor: '#f1c40f' },
  greenOn: { backgroundColor: '#27ae60', shadowColor: '#27ae60' },
  off: { backgroundColor: '#555' },

  timeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  timeLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    width: 50,
    textAlign: 'center',
  },
  redText: { color: '#e74c3c' },
  yellowText: { color: '#f1c40f' },
  greenText: { color: '#27ae60' },
  textOff: { color: 'transparent' },

  button: {
    backgroundColor: '#3498db',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});