import java.io.*;
import java.util.*;

public class Main {
    static int[] register;
    static int asked = 0;

    static int below(int value) {
        int lo = 0, hi = register.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (register[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static int ask(int lo, int hi) {
        if (++asked > 30) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        int end = below(hi);
        if (end < register.length && register[end] == hi) end++;
        return end - below(lo);
    }

    // Return the badge number of the ambulance called k-th.
    static int findBadge(int n, int y, int k) {
        int low = 0;
        for (int bit = 29; bit >= 0; bit--) {
            int first = y >> bit & 1;
            int start = low + (first << bit);
            int count = ask(start, start + ((1 << bit) - 1));
            if (k <= count) {
                low = start;
            } else {
                k -= count;
                low += (1 - first) << bit;  // viz: skip
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int y = in.nextInt();
        int k = in.nextInt();
        register = new int[n];
        for (int i = 0; i < n; i++) register[i] = in.nextInt();
        Arrays.sort(register);
        System.out.println(findBadge(n, y, k));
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
