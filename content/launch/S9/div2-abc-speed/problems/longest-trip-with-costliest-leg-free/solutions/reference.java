import java.io.*;
import java.util.*;

public class Main {
    // fare[i] is the fare of leg i. Return the longest number of legs she can ride.
    static int longestTrip(int n, long b, int[] fare) {
        int[] big = new int[n];
        int head = 0, tail = 0, left = 0, best = 0;
        long total = 0;
        for (int right = 0; right < n; right++) {
            total += fare[right];
            while (tail > head && fare[big[tail - 1]] <= fare[right]) tail--;
            big[tail++] = right;
            while (total - fare[big[head]] > b) {
                total -= fare[left];  // viz: drop
                if (big[head] == left) head++;
                left++;
            }
            best = Math.max(best, right - left + 1);  // viz: keep
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long b = in.nextLong();
        int[] fare = new int[n];
        for (int i = 0; i < n; i++) fare[i] = in.nextInt();
        System.out.println(longestTrip(n, b, fare));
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
