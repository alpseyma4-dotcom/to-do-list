import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/layout';
import { typography } from '../theme/typography';

type TimerMode = 'focus' | 'break';

const MIN_FOCUS = 5;
const MAX_FOCUS = 90;
const MIN_BREAK = 1;
const MAX_BREAK = 30;

const CLOCK_TICKS = Array.from({ length: 12 }, (_, i) => i * 30);

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function PomodoroTimer() {
  const [mode, setMode] = useState<TimerMode>('focus');
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const getDurationSeconds = (targetMode: TimerMode) =>
    (targetMode === 'focus' ? focusMinutes : breakMinutes) * 60;

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          const nextMode: TimerMode = mode === 'focus' ? 'break' : 'focus';
          setMode(nextMode);
          return getDurationSeconds(nextMode);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, mode, focusMinutes, breakMinutes]);

  const switchMode = (nextMode: TimerMode) => {
    setIsRunning(false);
    setMode(nextMode);
    setSecondsLeft(getDurationSeconds(nextMode));
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(getDurationSeconds(mode));
  };

  const adjustDuration = (target: TimerMode, delta: number) => {
    if (isRunning) return;
    if (target === 'focus') {
      const next = Math.min(MAX_FOCUS, Math.max(MIN_FOCUS, focusMinutes + delta));
      setFocusMinutes(next);
      if (mode === 'focus') setSecondsLeft(next * 60);
    } else {
      const next = Math.min(MAX_BREAK, Math.max(MIN_BREAK, breakMinutes + delta));
      setBreakMinutes(next);
      if (mode === 'break') setSecondsLeft(next * 60);
    }
  };

  const accentColor = mode === 'focus' ? colors.lavender : colors.softBlue;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pomodoro</Text>

      <View style={styles.modeSwitch}>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'focus' && styles.modeBtnActive]}
          onPress={() => switchMode('focus')}
        >
          <Text
            style={[
              styles.modeText,
              mode === 'focus' && styles.modeTextActive,
            ]}
          >
            Odak ({focusMinutes} dk)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'break' && styles.modeBtnActive]}
          onPress={() => switchMode('break')}
        >
          <Text
            style={[
              styles.modeText,
              mode === 'break' && styles.modeTextActive,
            ]}
          >
            Mola ({breakMinutes} dk)
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.clockWrapper}>
        <View style={[styles.clockFace, { borderColor: accentColor }]}>
          {CLOCK_TICKS.map((deg) => (
            <View
              key={deg}
              style={[
                styles.tickContainer,
                { transform: [{ rotate: `${deg}deg` }] },
              ]}
            >
              <View
                style={[
                  styles.tickMark,
                  deg % 90 === 0 && { backgroundColor: accentColor, height: 10 },
                ]}
              />
            </View>
          ))}

          <View style={styles.clockCenter}>
            <Text style={styles.timerText}>{formatTime(secondsLeft)}</Text>
            <Text style={styles.modeLabel}>
              {mode === 'focus' ? 'Odaklanma Zamanı' : 'Kısa Mola'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.adjustRow}>
        <View style={styles.adjustCard}>
          <Text style={styles.adjustLabel}>Odak Süresi</Text>
          <View style={styles.stepper}>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => adjustDuration('focus', -5)}
              disabled={isRunning}
            >
              <Ionicons name="remove" size={16} color={colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.stepValue}>{focusMinutes} dk</Text>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => adjustDuration('focus', 5)}
              disabled={isRunning}
            >
              <Ionicons name="add" size={16} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.adjustCard}>
          <Text style={styles.adjustLabel}>Mola Süresi</Text>
          <View style={styles.stepper}>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => adjustDuration('break', -1)}
              disabled={isRunning}
            >
              <Ionicons name="remove" size={16} color={colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.stepValue}>{breakMinutes} dk</Text>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => adjustDuration('break', 1)}
              disabled={isRunning}
            >
              <Ionicons name="add" size={16} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.primaryBtn, { backgroundColor: accentColor }]}
          onPress={() => setIsRunning((prev) => !prev)}
        >
          <Ionicons
            name={isRunning ? 'pause' : 'play'}
            size={22}
            color="#FFFFFF"
          />
          <Text style={styles.primaryBtnText}>
            {isRunning ? 'Duraklat' : 'Başlat'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.resetBtn}
          onPress={handleReset}
          accessibilityLabel="Sıfırla"
        >
          <Ionicons name="refresh" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    ...typography.pageTitle,
    marginBottom: spacing.md,
  },
  modeSwitch: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceSubtle,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: 4,
    marginBottom: spacing.xl,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: radius.sm,
  },
  modeBtnActive: {
    backgroundColor: colors.surfaceStrong,
  },
  modeText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  modeTextActive: {
    color: colors.lavender,
    fontWeight: '600',
  },
  clockWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  clockFace: {
    width: 244,
    height: 244,
    borderRadius: 122,
    backgroundColor: colors.surfaceStrong,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.lavender,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 6,
  },
  tickContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    paddingTop: 10,
  },
  tickMark: {
    width: 2,
    height: 6,
    borderRadius: 2,
    backgroundColor: colors.lavenderMuted,
  },
  clockCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    fontSize: 52,
    fontWeight: '700',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
    letterSpacing: -1,
  },
  modeLabel: {
    ...typography.caption,
    marginTop: 6,
  },
  controls: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: radius.md,
    paddingVertical: 14,
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  resetBtn: {
    width: 52,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceStrong,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  adjustRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: spacing.md,
  },
  adjustCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  adjustLabel: {
    ...typography.caption,
    fontSize: 12,
    marginBottom: 6,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.lilacSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    minWidth: 44,
    textAlign: 'center',
  },
});
