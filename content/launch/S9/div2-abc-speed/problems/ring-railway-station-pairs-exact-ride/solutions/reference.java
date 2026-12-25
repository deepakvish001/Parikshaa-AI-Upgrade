import java.io.*;
import java.util.*;

public class Main {
    // gap[i] is the track after station i + 1. Return the number of pairs.
    static long exactRidePairs(int n, long d, int[] gap) {
        long total = 0;
        long[] places = new long[n];
        for (int i = 0; i < n; i++) {
            places[i] = total;
            total += gap[i];
        }
        if (2 * d > total) return 0;
        long pairs = 0;
        for (long p : places) {
            if (Arrays.binarySearch(places, (p + d) % total) >= 0) pairs++;  // viz: look
        }
        if (2 * d == total) pairs /= 2;
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        int[] gap = new int[n];
        for (int i = 0; i < n; i++) gap[i] = in.nextInt();
        System.out.println(exactRidePairs(n, d, gap));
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
