import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Line } from 'react-native-svg';

interface CompassGraphicProps {
  size?: number;
}

export default function CompassGraphic({ size = 200 }: CompassGraphicProps) {
  const center = size / 2;
  const outerRadius = size / 2 - 10;
  const innerRadius = 20;

  // Generate radial lines for compass rose effect
  const lines = [];
  const numLines = 32;
  for (let i = 0; i < numLines; i++) {
    const angle = (i * 360) / numLines;
    const radians = (angle * Math.PI) / 180;
    const startRadius = innerRadius;
    const endRadius = outerRadius - (i % 2 === 0 ? 0 : 20);

    const x1 = center + startRadius * Math.cos(radians);
    const y1 = center + startRadius * Math.sin(radians);
    const x2 = center + endRadius * Math.cos(radians);
    const y2 = center + endRadius * Math.sin(radians);

    lines.push(
      <Line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#212121"
        strokeWidth={i % 4 === 0 ? 3 : 1.5}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {lines}

        {/* Center circle */}
        <Circle
          cx={center}
          cy={center}
          r={innerRadius}
          fill="#212121"
        />

        {/* Outer circle */}
        <Circle
          cx={center}
          cy={center}
          r={outerRadius}
          fill="none"
          stroke="#212121"
          strokeWidth={3}
        />

        {/* North arrow */}
        <Path
          d={`M ${center} ${center - innerRadius} L ${center + 8} ${center - 5} L ${center - 8} ${center - 5} Z`}
          fill="#212121"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
