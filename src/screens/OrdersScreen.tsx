import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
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

// --- Main Orders Screen ---
const OrdersScreen = () => {
  const [activeTab, setActiveTab] = useState('Open');
  const tabs = ['Open', 'Executed', 'GTT', 'Baskets', 'SIPs', 'Alerts'];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* NIFTY Ticker Header */}
      <HeaderBar />

      {/* Top Tab Navigator */}
      <View style={styles.topTabContainer}>
        {/* Row 1: Scrollable Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabScrollView}
          contentContainerStyle={styles.tabScrollViewContent}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabButton,
                activeTab === tab && styles.tabButtonActive,
              ]}
              onPress={() => setActiveTab(tab)}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive,
                ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Row 2: Icons and Tradebook */}
        <View style={styles.tabBottomRow}>
          <View style={styles.topTabIcons}>
            <MaterialCommunityIcons name="magnify" size={22} color="#9b9b9b" />
            <MaterialCommunityIcons
              name="tune-variant"
              size={22}
              color="#9b9b9b"
              style={{marginLeft: 20}}
            />
          </View>
          <TouchableOpacity style={styles.tradebookButton}>
            <MaterialCommunityIcons
              name="record-circle-outline"
              size={16}
              color="#3b82f6"
              style={{marginRight: 4}}
            />
            <Text style={styles.tradebookText}>Tradebook</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Empty State Content */}
      <View style={styles.emptyStateContainer}>
        {/* Placeholder for the image */}
        <MaterialCommunityIcons
          name="file-multiple-outline"
          size={100}
          color="#e0e0e0"
        />
        <Text style={styles.emptyTitle}>No pending orders</Text>
        <Text style={styles.emptyDescription}>
          Place an order from your watchlist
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

  // --- Top Tab Bar Styles (Corrected) ---
  topTabContainer: {
    flexDirection: 'column', // Stack tabs and icons vertically
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
    paddingTop: 4, // Padding at the very top of the tab area
    marginBottom: 12,
  },
  tabScrollView: {
    // The scroll view itself
  },
  tabScrollViewContent: {
    paddingLeft: 16, // Start the tabs with some padding
  },
  tabButton: {
    paddingVertical: 10,
    marginRight: 20,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabButtonActive: {
    borderBottomColor: '#3b82f6', // Active blue border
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
  tabBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16, // Padding for the icon/tradebook row
    paddingVertical: 12,
  },
  topTabIcons: {
    flexDirection: 'row',
  },
  tradebookButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tradebookText: {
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

export default OrdersScreen;