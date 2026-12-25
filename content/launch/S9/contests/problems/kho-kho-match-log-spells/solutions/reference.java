import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 1000000007;
    static int[] zero, one, top, many;
    static int used = 2;

    static void addValue(int value, int count, int ways) {
        int node = 1;
        for (int bit = 29; bit >= 0; bit--) {
            int[] side = ((value >> bit) & 1) == 1 ? one : zero;
            if (side[node] == 0) {
                top[used] = -1;
                side[node] = used++;
            }
            node = side[node];
            if (count > top[node]) {
                top[node] = count;
                many[node] = ways;
            } else if (count == top[node]) {
                many[node] = (int) (((long) many[node] + ways) % MOD);
            }
        }
    }

    static int best;
    static long total;

    static void take(int n) {
        if (top[n] > best) {
            best = top[n];
            total = many[n];
        } else if (top[n] == best) {
            total += many[n];
        }
    }

    static int[] bestSpells(int[] a, int K) {
        int size = 30 * (a.length + 1) + 2;
        zero = new int[size];
        one = new int[size];
        top = new int[size];
        many = new int[size];
        addValue(0, 0, 1);
        int prefix = 0, count = 0, ways = 0;
        for (int x : a) {
            prefix ^= x;
            best = -1;
            total = 0;
            int node = 1;
            for (int bit = 29; bit >= 0 && node != 0; bit--) {
                int p = (prefix >> bit) & 1;
                if (((K >> bit) & 1) == 1) {
                    node = p == 1 ? zero[node] : one[node];
                } else {
                    int whole = p == 1 ? zero[node] : one[node];
                    if (whole != 0) take(whole);
                    node = p == 1 ? one[node] : zero[node];
                }
            }
            if (node != 0) take(node);
            if (best >= 0) {
                count = best + 1;
                ways = (int) (total % MOD);  // viz: take
                addValue(prefix, count, ways);
            } else {
                count = 0;
                ways = 0;  // viz: none
            }
        }
        return new int[] {count, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int K = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = bestSpells(a, K);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
