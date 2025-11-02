import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
// Make sure you have @expo/vector-icons or react-native-vector-icons installed
import {MaterialCommunityIcons} from '@expo/vector-icons';

// --- TickerBlock Component (For Header) ---
const TickerBlock = ({symbol, price, change, changePercent}: any) => {
  const isNegative = change.startsWith('-');
  const changeString = `${change} (${changePercent})`;
  const colorStyle = isNegative ? styles.negativeText : styles.positiveText;

  return (
    <TouchableOpacity style={styles.tickerItem}>
      <View style={styles.tickerInfo}>
        <Text style={styles.tickerSymbol}>{symbol}</Text>
        <Text style={[styles.tickerPrice, colorStyle]}>{price}</Text>
      </View>
      <Text style={[styles.tickerChange, colorStyle]}>{changeString}</Text>
    </TouchableOpacity>
  );
};

// --- HeaderBar Component (For NIFTY tickers) ---
const HeaderBar = () => {
  return (
    <View style={styles.headerBarContainer}>
      <View style={styles.tickersWrapper}>
        <TickerBlock
          symbol="NIFTY 50"
          price="25,722.10"
          change="-155.75"
          changePercent="-0.60%"
        />
        <TickerBlock
          symbol="NIFTY BANK"
          price="57,776.35"
          change="-254.75"
          changePercent="-0.4"
        />
      </View>
      <View style={styles.iconsWrapper}>
        <MaterialCommunityIcons name="cart-outline" size={24} color="#666" />
        <MaterialCommunityIcons
          name="chevron-down"
          size={28}
          color="#666"
          style={styles.iconSpacing}
        />
      </View>
    </View>
  );
};

// --- Main Portfolio Screen ---
const PortfolioScreen = () => {
  const [activeTab, setActiveTab] = useState('Holdings');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* NIFTY Ticker Header */}
      <HeaderBar />

      {/* Top Tab Navigator (Holdings / Positions) */}
      <View style={styles.topTabContainer}>
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab('Holdings')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'Holdings' && styles.tabTextActive,
            ]}>
            Holdings
          </Text>
          {activeTab === 'Holdings' && <View style={styles.tabIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab('Positions')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'Positions' && styles.tabTextActive,
            ]}>
            Positions
          </Text>
          {activeTab === 'Positions' && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Sub-Header (Filters & Links) */}
      <View style={styles.subHeaderContainer}>
        {/* Left Side: Icons & Filter */}
        <View style={styles.subHeaderLeft}>
          <MaterialCommunityIcons
            name="magnify"
            size={22}
            color="#9b9b9b"
            style={{marginRight: 16}}
          />
          <MaterialCommunityIcons
            name="tune-variant"
            size={22}
            color="#9b9b9b"
            style={{marginRight: 16}}
          />
          <TouchableOpacity style={styles.equityButton}>
            <Text style={styles.equityButtonText}>Equity</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={20}
              color="#3b82f6"
            />
          </TouchableOpacity>
        </View>

        {/* Right Side: Links */}
        <View style={styles.subHeaderRight}>
          <TouchableOpacity style={styles.subHeaderLink}>
            <MaterialCommunityIcons
              name="account-group-outline"
              size={20}
              color="#666" // Icon is grey in image
              style={{marginRight: 4}}
            />
            <Text style={styles.subHeaderLinkText}>Family</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.subHeaderLink, {marginLeft: 16}]}>
            <MaterialCommunityIcons
              name="chart-pie"
              size={20}
              color="#3b82f6" // Icon is blue in image
              style={{marginRight: 4}}
            />
            <Text style={styles.subHeaderLinkText}>Analytics</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Empty State Content */}
      <View style={styles.emptyStateContainer}>
        {/* Placeholder for the image */}
        <MaterialCommunityIcons
          name="briefcase-outline" // Using this as a placeholder
          size={100}
          color="#e0e0e0"
        />
        <Text style={styles.emptyTitle}>No holdings</Text>
        <Text style={styles.emptyDescription}>
          Buy equities from your watchlist
        </Text>
      </View>
    </SafeAreaView>
  );
};

// --- All Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  // --- HeaderBar Styles ---
  headerBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tickersWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tickerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 16,
  },
  tickerInfo: {
    flexDirection: 'column',
  },
  tickerSymbol: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#424242',
  },
  tickerPrice: {
    fontSize: 13,
    color: '#424242',
    marginTop: 2,
  },
  tickerChange: {
    fontSize: 12,
    fontWeight: '500',
    alignSelf: 'flex-start',
    paddingTop: 2,
    marginLeft: 8,
  },
  iconsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginLeft: 16,
  },
  negativeText: {
    color: '#ef5350', // Red
  },
  positiveText: {
    color: '#26a69a', // Green
  },

  // --- Top Tab (Holdings/Positions) Styles ---
  topTabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  tabButton: {
    paddingVertical: 14,
    marginRight: 24,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  tabIndicator: {
    height: 3,
    backgroundColor: '#3b82f6',
    marginTop: 10,
    borderRadius: 3,
    alignSelf: 'stretch',
  },

  // --- Sub-Header (Filter/Links) Styles ---
  subHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  subHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  equityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f5ff', // Light blue background
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  equityButtonText: {
    color: '#3b82f6',
    fontWeight: '500',
    fontSize: 13,
    marginRight: 2,
  },
  subHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subHeaderLink: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subHeaderLinkText: {
    color: '#3b82f6',
    fontSize: 13,
    fontWeight: '500',
  },

  // --- Empty State Styles ---
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#424242',
    marginTop: 16,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#9b9b9b',
    marginTop: 8,
  },
});

export default PortfolioScreen;